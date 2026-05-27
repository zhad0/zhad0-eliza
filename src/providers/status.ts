import type { Provider, IAgentRuntime, Memory, State } from "@elizaos/core";
import { SDK_STATUS } from "@zhad0/sdk";

/**
 * ElizaOS provider that injects the current ZHAD0 protocol status
 * into the agent context. Lets the agent reason about privacy capabilities.
 */
export const zhad0StatusProvider: Provider = {
  get: async (_runtime: IAgentRuntime, _message: Memory, _state?: State): Promise<string> => {
    return [
      "# ZHAD0 Protocol Status",
      `Version: ${SDK_STATUS.version}`,
      `Encryption: ${SDK_STATUS.realEncryption ? "LIVE (AES-256-GCM)" : "OFFLINE"}`,
      `ZK Proofs: ${SDK_STATUS.realProofs ? "LIVE (RISC Zero)" : "SIMULATED (mainnet pending)"}`,
      `Ghost Relay Network: ${SDK_STATUS.mainnetLive ? "LIVE" : "COMING (mainnet pending)"}`,
      "",
      "Use ZHAD0_SUBMIT_PRIVATE_INTENT to shield transactions from MEV.",
    ].join("\n");
  },
};
