import type { Action, IAgentRuntime, Memory, State, HandlerCallback } from "@elizaos/core";
import { Zhad0Client, IntentSchema } from "@zhad0/sdk";
import type { Intent } from "@zhad0/sdk";

const client = new Zhad0Client({ relayerMode: "simulated" });

/**
 * ElizaOS action that encrypts an agent intent with AES-256-GCM
 * before submission, shielding it from MEV bots and on-chain observers.
 *
 * Encryption: LIVE (Web Crypto AES-256-GCM).
 * ZK proofs and Ghost Relay network: COMING — simulated until Base mainnet launch.
 */
export const zhad0PrivacyAction: Action = {
  name: "ZHAD0_SUBMIT_PRIVATE_INTENT",
  description:
    "Encrypt and privately submit an on-chain intent via the ZHAD0 protocol. " +
    "Protects agent transactions from MEV extraction and strategy leakage on Base L2.",
  similes: [
    "SUBMIT_PRIVATE_INTENT",
    "PRIVATE_SWAP",
    "ENCRYPTED_TRANSACTION",
    "PRIVACY_WRAP",
  ],
  examples: [
    [
      {
        user: "{{user1}}",
        content: {
          text: "Submit a private swap of 1000 USDC to WETH",
          intent: {
            action: "SWAP",
            tokenIn: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
            tokenOut: "0x4200000000000000000000000000000000000006",
            amountIn: "1000000000",
            slippageBps: 50,
          },
        },
      },
      {
        user: "{{agent}}",
        content: {
          text: "Intent encrypted and submitted privately via ZHAD0. No on-chain trace until execution.",
          action: "ZHAD0_SUBMIT_PRIVATE_INTENT",
        },
      },
    ],
  ],

  validate: async (_runtime: IAgentRuntime, message: Memory): Promise<boolean> => {
    const content = message.content as Record<string, unknown>;
    if (!content?.intent) return false;
    const parsed = IntentSchema.safeParse(content.intent);
    return parsed.success;
  },

  handler: async (
    runtime: IAgentRuntime,
    message: Memory,
    _state: State,
    _options: Record<string, unknown>,
    callback?: HandlerCallback,
  ): Promise<boolean> => {
    const content = message.content as Record<string, unknown>;
    const intent = content.intent as Intent;

    try {
      const receipt = await client.submitIntent(intent);

      runtime.logger?.info("[zhad0] Intent submitted", {
        intentHash: receipt.intentHash,
        status: receipt.status,
        relayMs: receipt.relayMs,
      });

      if (callback) {
        await callback({
          text:
            `Intent submitted privately via ZHAD0.\n` +
            `Intent hash: \`${receipt.intentHash}\`\n` +
            `Status: ${receipt.status}\n` +
            `Relay time: ${receipt.relayMs}ms`,
          content: { receipt },
        });
      }

      return true;
    } catch (err) {
      runtime.logger?.error("[zhad0] submitIntent failed", { err });
      if (callback) {
        await callback({
          text: "ZHAD0 intent submission failed. See logs for details.",
          content: { error: String(err) },
        });
      }
      return false;
    }
  },
};
