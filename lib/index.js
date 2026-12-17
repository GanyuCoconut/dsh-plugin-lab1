/**
 * dsh-lab-gate — help an agent run joint acceptance checks for course labs
 * that submit multiple public GitHub repositories (tags, PRs, key paths).
 *
 * Host contract (community practice):
 * - export `name` matching package.json / cordis.patch.yml
 * - export `apply(ctx, config)` to register tools on the microkernel
 */
export const name = "dsh-plugin-lab1";
export const inject = ["tools"];
export const Config = {
    githubToken: "",
    defaultOwner: "GanyuCoconut",
};
function headers(token) {
    const h = {
        Accept: "application/vnd.github+json",
        "User-Agent": "dsh-lab-gate",
        "X-GitHub-Api-Version": "2022-11-28",
    };
    if (token)
        h.Authorization = `Bearer ${token}`;
    return h;
}
async function ghJson(path, token) {
    const res = await fetch(`https://api.github.com${path}`, {
        headers: headers(token),
    });
    let body = null;
    const text = await res.text();
    try {
        body = text ? JSON.parse(text) : null;
    }
    catch {
        body = text;
    }
    return { ok: res.ok, status: res.status, body };
}
async function pathExists(owner, repo, path, ref, token) {
    const enc = path
        .split("/")
        .map((p) => encodeURIComponent(p))
        .join("/");
    const r = await ghJson(`/repos/${owner}/${repo}/contents/${enc}?ref=${encodeURIComponent(ref)}`, token);
    return r.ok;
}
/**
 * Host calls `apply` after the patch row mounts this package.
 */
export function apply(ctx, config = {}) {
    const token = (config.githubToken || Config.githubToken || "").trim() || undefined;
    const defaultOwner = (config.defaultOwner || Config.defaultOwner || "GanyuCoconut").trim();
    if (!ctx?.tools?.register) {
        console.log(`[${name}] loaded (tools service not injected)`);
        return;
    }
    ctx.tools.register({
        name: "lab_repo_snapshot",
        description: "Summarize a public GitHub repository for lab acceptance: default branch tip, tags, and recent pull requests (open + recently merged).",
        parameters: {
            owner: {
                type: "string",
                required: false,
                description: `GitHub owner/org. Defaults to ${defaultOwner}.`,
            },
            repo: {
                type: "string",
                required: true,
                description: "Repository name, e.g. svg-editor-cli",
            },
            pr_limit: {
                type: "number",
                required: false,
                description: "How many recent PRs to list (default 10).",
            },
        },
        async execute(args) {
            const owner = (args.owner || defaultOwner).trim();
            const repo = String(args.repo || "").trim();
            if (!repo) {
                return { ok: false, error: "repo is required" };
            }
            const limit = Math.min(Math.max(Number(args.pr_limit ?? 10) || 10, 1), 30);
            const meta = await ghJson(`/repos/${owner}/${repo}`, token);
            if (!meta.ok) {
                return {
                    ok: false,
                    error: `cannot read repo ${owner}/${repo}`,
                    status: meta.status,
                    detail: meta.body?.message ?? meta.body,
                };
            }
            const tags = await ghJson(`/repos/${owner}/${repo}/tags?per_page=20`, token);
            const prs = await ghJson(`/repos/${owner}/${repo}/pulls?state=all&per_page=${limit}`, token);
            return {
                ok: true,
                repository: `${owner}/${repo}`,
                html_url: meta.body.html_url,
                default_branch: meta.body.default_branch,
                pushed_at: meta.body.pushed_at,
                tags: Array.isArray(tags.body)
                    ? tags.body.map((t) => ({
                        name: t.name,
                        sha: t.commit?.sha,
                    }))
                    : [],
                pull_requests: Array.isArray(prs.body)
                    ? prs.body.map((p) => ({
                        number: p.number,
                        title: p.title,
                        state: p.merged_at ? "merged" : p.state,
                        user: p.user?.login,
                        merged_at: p.merged_at,
                        html_url: p.html_url,
                    }))
                    : [],
            };
        },
    });
    ctx.tools.register({
        name: "lab_acceptance_checklist",
        description: "Run a Lab1 Phase 2 oriented acceptance checklist across the three course repositories (VSCode extension, SVG CLI with tag p2, and this dsh plugin). Reports missing tags, open PRs, and whether key deliverable paths exist.",
        parameters: {
            owner: {
                type: "string",
                required: false,
                description: `GitHub owner. Defaults to ${defaultOwner}.`,
            },
        },
        async execute(args) {
            const owner = (args.owner || defaultOwner).trim();
            const plan = [
                {
                    id: "part1-vscode",
                    repo: "svg-vscode-extension",
                    requireTag: null,
                    paths: [
                        "src/extension.ts",
                        "doc/README.md",
                        "docs/images/vscode-svg-badge.jpg",
                        "docs/images/vscode-svg-outline.jpg",
                        "examples/flowchart.svg",
                    ],
                },
                {
                    id: "part2-cli",
                    repo: "svg-editor-cli",
                    requireTag: "p2",
                    paths: [
                        "doc/README.md",
                        "doc/GROUP_SUBMISSION.md",
                        "docs/metrics/summary.md",
                        "src/plugin/types.ts",
                        "src/plugins/command-stats/index.ts",
                        "src/plugins/command-dir/index.ts",
                        "src/plugins/shape-box/index.ts",
                        "src/plugins/tree-modified-star/index.ts",
                    ],
                },
                {
                    id: "part3-dsh",
                    repo: "dsh-plugin-lab1",
                    requireTag: null,
                    paths: [
                        "src/index.ts",
                        "cordis.patch.yml",
                        "dsh.plugin.json",
                        "README.md",
                        "skills/lab-acceptance/SKILL.md",
                    ],
                },
            ];
            const results = [];
            for (const item of plan) {
                const tags = await ghJson(`/repos/${owner}/${item.repo}/tags?per_page=30`, token);
                const tagNames = Array.isArray(tags.body)
                    ? tags.body.map((t) => t.name)
                    : [];
                const ref = item.requireTag && tagNames.includes(item.requireTag)
                    ? item.requireTag
                    : "master";
                const openPrs = await ghJson(`/repos/${owner}/${item.repo}/pulls?state=open&per_page=10`, token);
                const pathChecks = [];
                for (const p of item.paths) {
                    pathChecks.push({
                        path: p,
                        exists: await pathExists(owner, item.repo, p, ref, token),
                    });
                }
                const missingPaths = pathChecks.filter((c) => !c.exists).map((c) => c.path);
                const tagOk = !item.requireTag || tagNames.includes(item.requireTag);
                const openList = Array.isArray(openPrs.body) ? openPrs.body : [];
                results.push({
                    id: item.id,
                    repository: `${owner}/${item.repo}`,
                    checked_ref: ref,
                    required_tag: item.requireTag,
                    tag_ok: tagOk,
                    tags: tagNames,
                    open_pr_count: openList.length,
                    open_prs: openList.map((p) => ({
                        number: p.number,
                        title: p.title,
                        html_url: p.html_url,
                    })),
                    missing_paths: missingPaths,
                    pass: tagOk &&
                        openList.length === 0 &&
                        missingPaths.length === 0,
                });
            }
            return {
                ok: true,
                owner,
                all_pass: results.every((r) => r.pass),
                results,
                hint: results.every((r) => r.pass)
                    ? "All automated checks passed. Still fill group number / real names in doc/GROUP_SUBMISSION.md before submitting."
                    : "Fix failing repos first (merge open PRs, add missing paths, ensure tag p2 on CLI).",
            };
        },
    });
}
