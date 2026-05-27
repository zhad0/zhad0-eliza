import type { Plugin } from "@elizaos/core";
import { zhad0PrivacyAction } from "./actions/submitPrivateIntent.js";
import { zhad0StatusProvider } from "./providers/status.js";
import type { Zhad0ElizaConfig } from "./types.js";

/**
 * ZHAD0 ElizaOS plugin.
 *
 * Adds privacy-preserving intent submission to any ElizaOS agent.
 * Intents are encrypted with AES-256-GCM before leaving the agent's
 * local runtime, shielding strategies from MEV bots and chain observers.
 *
 * @example
 * ```ts
 * import { zhad0Plugin } from "@zhad0/eliza-plugin";
 *
 * const agent = await AgentRuntime.create({
 *   plugins: [zhad0Plugin()],
 * });
 * ```
 */
export function zhad0Plugin(_config?: Zhad0ElizaConfig): Plugin {
  return {
    name: "@zhad0/eliza-plugin",
    description:
      "Zero-knowledge privacy layer for ElizaOS agents on Base L2. " +
      "Encrypts agent intents with AES-256-GCM, generates ZK validity proofs, " +
      "and relays transactions through the ZHAD0 Ghost Relay network.",
    actions: [zhad0PrivacyAction],
    providers: [zhad0StatusProvider],
  };
}
