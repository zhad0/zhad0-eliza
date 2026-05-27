export interface Zhad0ElizaConfig {
  /**
   * ZHAD0 relayer mode.
   * - "simulated"  (default) — client-side encryption only; ZK proofs and
   *   relay are stubbed until the Ghost Relay network launches on Base mainnet.
   * - "ghost"      — live Ghost Relay submission (requires mainnet launch).
   */
  relayerMode?: "ghost" | "simulated";

  /**
   * Target network.
   * - "base-mainnet" (default) — Base L2 (chain ID 8453).
   * - "base-sepolia" — Base testnet.
   */
  network?: "base-mainnet" | "base-sepolia";

  /** Log encrypted intent hashes to the ElizaOS logger. Default: true. */
  logIntentHashes?: boolean;
}
