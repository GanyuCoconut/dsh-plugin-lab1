/**
 * dsh-lab-gate — help an agent run joint acceptance checks for course labs
 * that submit multiple public GitHub repositories (tags, PRs, key paths).
 *
 * Host contract (community practice):
 * - export `name` matching package.json / cordis.patch.yml
 * - export `apply(ctx, config)` to register tools on the microkernel
 */
export declare const name = "dsh-plugin-lab1";
export declare const inject: string[];
export interface LabGateConfig {
    /** Optional GitHub token for higher rate limits; public repos work without it. */
    githubToken?: string;
    /** Default owner when a tool call omits owner. */
    defaultOwner?: string;
}
export declare const Config: {
    githubToken: string;
    defaultOwner: string;
};
/**
 * Host calls `apply` after the patch row mounts this package.
 */
export declare function apply(ctx: any, config?: LabGateConfig): void;
