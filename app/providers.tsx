"use client";

import * as React from "react";
import {
  RainbowKitProvider,
  connectorsForWallets,
} from "@rainbow-me/rainbowkit";
import {
  coinbaseWallet,
  metaMaskWallet,
  argentWallet,
  trustWallet,
  ledgerWallet,
  rainbowWallet,
} from "@rainbow-me/rainbowkit/wallets";
import { mainnet, base } from "wagmi/chains";
import { defineChain } from "viem";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider, createConfig, http } from "wagmi";

const projectId = process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID as string;
coinbaseWallet.preference = "smartWalletOnly";

// Define Monad Mainnet
const monad = defineChain({
  id: 143,
  name: "Monad",
  nativeCurrency: {
    decimals: 18,
    name: "Monad",
    symbol: "MON",
  },
  rpcUrls: {
    default: { http: ["https://rpc1.monad.xyz"] },
  },
  blockExplorers: {
    default: { name: "Monadscan", url: "https://monadscan.com" },
  },
  iconUrl: "/monad.svg",
  testnet: false,
});

// Define Monad Testnet
const monadTestnet = defineChain({
  id: 10143,
  name: "Monad Testnet",
  nativeCurrency: {
    decimals: 18,
    name: "Monad",
    symbol: "MON",
  },
  rpcUrls: {
    default: { http: ["https://monad-testnet.gateway.tatum.io"] },
  },
  blockExplorers: {
    default: { name: "Monadscan", url: "https://monadscan.com" },
  },
  iconUrl: "/monad.svg",
  testnet: true,
});

const connectors = connectorsForWallets(
  [
    {
      groupName: "Recommended Wallet",
      wallets: [coinbaseWallet],
    },
    {
      groupName: "Other",
      wallets: [
        rainbowWallet,
        metaMaskWallet,
        argentWallet,
        trustWallet,
        ledgerWallet,
      ],
    },
  ],
  {
    appName: "0x Swap Demo App",
    projectId,
  }
);

// Get RPC URL from environment variables with fallback
const getRpcUrl = (chainId: number) => {
  // Check for chain-specific environment variables first
  let chainEnvVar: string;
  
  if (chainId === 1) {
    chainEnvVar = "NEXT_PUBLIC_ETHEREUM_RPC_URL";
  } else if (chainId === 8453) {
    chainEnvVar = "NEXT_PUBLIC_BASE_RPC_URL";
  } else if (chainId === 143) {
    chainEnvVar = "NEXT_PUBLIC_MONAD_RPC_URL";
  } else if (chainId === 10143) {
    chainEnvVar = "NEXT_PUBLIC_MONAD_TESTNET_RPC_URL";
  } else {
    chainEnvVar = "";
  }

  const chainRpcUrl = process.env[chainEnvVar];

  if (chainRpcUrl) {
    return chainRpcUrl;
  }

  // Default fallbacks for each chain
  if (chainId === 1) {
    return "https://eth.llamarpc.com";
  } else if (chainId === 8453) {
    return "https://mainnet.base.org";
  } else if (chainId === 143) {
    return "https://rpc1.monad.xyz";
  } else if (chainId === 10143) {
    return "https://monad-testnet.gateway.tatum.io";
  }
};

const config = createConfig({
  chains: [mainnet, base, monad, monadTestnet],
  // turn off injected provider discovery
  multiInjectedProviderDiscovery: false,
  connectors,
  ssr: true,
  transports: {
    [mainnet.id]: http(getRpcUrl(mainnet.id)),
    [base.id]: http(getRpcUrl(base.id)),
    [monad.id]: http(getRpcUrl(monad.id)),
    [monadTestnet.id]: http(getRpcUrl(monadTestnet.id)),
  },
});

const queryClient = new QueryClient();

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <RainbowKitProvider>{children}</RainbowKitProvider>{" "}
        </QueryClientProvider>
      </WagmiProvider>
    </div>
  );
}
