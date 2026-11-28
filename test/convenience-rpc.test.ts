import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { walletFromEnv } from '../src/convenience.js';

const TEST_PRIVATE_KEY = '0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80';
const TEST_WALLET_ADDRESS = '0x1111111111111111111111111111111111111111';

describe('walletFromEnv default RPC', () => {
  beforeEach(() => {
    vi.stubEnv('AGENT_PRIVATE_KEY', TEST_PRIVATE_KEY);
    vi.stubEnv('AGENT_WALLET_ADDRESS', TEST_WALLET_ADDRESS);
    vi.stubEnv('RPC_URL', undefined);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it.each([
    ['base', 8453, 'https://mainnet.base.org'],
    ['base-sepolia', 84532, 'https://sepolia.base.org'],
    ['ethereum', 1, 'https://cloudflare-eth.com'],
    ['arbitrum', 42161, 'https://arb1.arbitrum.io/rpc'],
    ['optimism', 10, 'https://mainnet.optimism.io'],
    ['polygon', 137, 'https://polygon-rpc.com'],
  ])('uses the default RPC for "%s" on both clients', (chain, chainId, rpcUrl) => {
    const wallet = walletFromEnv({ chain });

    expect(wallet.chain.id).toBe(chainId);
    expect(wallet.publicClient.transport.url).toBe(rpcUrl);
    expect(wallet.walletClient.transport.url).toBe(rpcUrl);
  });
});
