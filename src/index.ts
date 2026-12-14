/**
 * Lab1 Phase 2 Part 3 — DeepSeek Harness (dsh) plugin entry.
 *
 * This is a host-side scaffold only. The team should replace the placeholder
 * tool with a real capability informed by existing dsh plugins and daily agent use.
 *
 * Expected host contract (community practice):
 * - export `name` matching package.json name used by cordis.patch.yml
 * - export `apply(ctx, config)` to register tools / skills on the microkernel
 *
 * Peer packages such as `@deepseek-ai/dsh-tools` are provided by the dsh host
 * at runtime; they are listed as peerDependencies and not bundled here.
 */

export const name = "dsh-plugin-lab1";

export const inject = ["tools"];

export interface Lab1PluginConfig {
  /** Optional greeting shown by the placeholder tool. */
  greeting?: string;
}

export const Config = {
  greeting: "Lab1 Phase 2 dsh plugin scaffold is loaded.",
};

/**
 * Host calls `apply` after the patch row mounts this package.
 * Replace the placeholder registration with the team's real feature.
 */
export function apply(ctx: any, config: Lab1PluginConfig = {}): void {
  const greeting = config.greeting ?? Config.greeting;

  if (ctx?.tools?.register) {
    ctx.tools.register({
      name: "lab1_echo_status",
      description:
        "Placeholder tool for Lab1: returns a short status string to prove the plugin loaded.",
      parameters: {
        note: {
          type: "string",
          required: false,
          description: "Optional note echoed back to the caller.",
        },
      },
      async execute(args: { note?: string }) {
        return {
          ok: true,
          greeting,
          note: args?.note ?? null,
          hint: "Replace this tool with the team's real dsh enhancement before submission.",
        };
      },
    });
  } else {
    console.log(`[${name}] loaded (tools service not injected): ${greeting}`);
  }
}
