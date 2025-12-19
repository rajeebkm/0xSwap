# Monad Chain Integration

## Overview
This application now supports Monad Mainnet and Monad Testnet for token swaps using the 0x Swap API with Permit2.

## Chain Details

### Monad Mainnet
- **Chain ID**: 143 (0x8f)
- **Native Token**: MON (Monad)
- **RPC URL**: https://rpc1.monad.xyz
- **Block Explorer**: https://monadscan.com

### Monad Testnet
- **Chain ID**: 10143 (0x279f)
- **Native Token**: MON (Monad)
- **RPC URL**: https://monad-testnet.gateway.tatum.io
- **Block Explorer**: https://monadscan.com

## What's Been Added

### 1. Chain Configuration (`app/providers.tsx`)
- Added Monad Mainnet (Chain ID: 143) chain definition using `defineChain` from viem
- Added Monad Testnet (Chain ID: 10143) chain definition using `defineChain` from viem
- Updated RPC URL configuration to support both Monad chains
- Added both Monad chains to the list of supported chains in wagmi config
- Added transport configuration for both Monad Mainnet and Testnet
- Configured Monad logo (`/monad.svg`) to display in wallet connect dropdown for both chains

### 2. Token Constants (`src/constants.ts`)
- Added `MONAD_TOKENS` array with placeholder token addresses for Monad Mainnet
- Added `MONAD_TOKENS_BY_SYMBOL` mapping for Monad Mainnet
- Added `MONAD_TOKENS_BY_ADDRESS` mapping for Monad Mainnet
- Added `MONAD_TESTNET_TOKENS` array with placeholder token addresses for Monad Testnet
- Added `MONAD_TESTNET_TOKENS_BY_SYMBOL` mapping for Monad Testnet
- Added `MONAD_TESTNET_TOKENS_BY_ADDRESS` mapping for Monad Testnet

**⚠️ IMPORTANT**: The token addresses in constants.ts are placeholders. You need to update them with actual Monad token contract addresses for both Mainnet and Testnet:
- WMON (Wrapped Monad)
- USDC
- DAI

### 3. UI Components Updated

#### Price Component (`app/components/price.tsx`)
- Added `tokensListByChain()` function to return correct token list based on chain (supports both Monad Mainnet and Testnet)
- Updated `tokensByChain()` to handle Monad Mainnet and Testnet tokens
- Updated all token references to use dynamic chain-based lookups
- Added automatic token switching when chain changes (defaults to WMON on Monad chains)

#### Quote Component (`app/components/quote.tsx`)
- Added `tokensByAddressByChain()` function for dynamic token lookups
- Updated `sellTokenInfo()` and `buyTokenInfo()` to support all chains including Monad Mainnet and Testnet

## Environment Variables
You can optionally set custom RPC URLs for Monad chains:

```env
# Monad Mainnet
NEXT_PUBLIC_MONAD_RPC_URL=https://your-custom-mainnet-rpc-url

# Monad Testnet
NEXT_PUBLIC_MONAD_TESTNET_RPC_URL=https://your-custom-testnet-rpc-url
```

If not provided, the app will use these defaults:
- **Monad Mainnet**: https://rpc1.monad.xyz
- **Monad Testnet**: https://monad-testnet.gateway.tatum.io

## Testing

### For Monad Testnet (Chain ID: 10143)
1. Connect your wallet
2. Add Monad Testnet to your wallet or switch to it if already added
3. Select tokens for swap
4. The app will automatically use Monad Testnet-specific tokens and configuration

### For Monad Mainnet (Chain ID: 143)
1. Connect your wallet
2. Add Monad Mainnet to your wallet or switch to it if already added
3. Select tokens for swap
4. The app will automatically use Monad Mainnet-specific tokens and configuration

## Next Steps
1. **Update Token Addresses**: Replace placeholder addresses in `src/constants.ts` with actual Monad token addresses for both Mainnet and Testnet
2. **Test on Monad Testnet**: Test the integration thoroughly on Monad Testnet first
3. **Add More Tokens**: Add more Monad-native tokens as needed for both networks
4. **Production Testing**: Once token addresses are confirmed, test on Monad Mainnet

## Resources
- [0x Docs - Build on Monad](https://0x.org/docs/introduction/build-on-monad)
- [0x Swap API Documentation](https://0x.org/docs/0x-swap-api/introduction)
- [Monad Developer Resources](https://github.com/monad-developers)
- [Monadscan Block Explorer](https://monadscan.com)
- [Monad Official Website](https://monad.xyz)

## Notes
- The 0x Swap API fully supports both Monad Mainnet (Chain ID: 143) and Monad Testnet (Chain ID: 10143)
- Both networks are now configured and ready to use
- Remember to update token addresses in `src/constants.ts` with actual contract addresses from Monad networks
- The default sell token on Monad chains is WMON (Wrapped Monad) instead of WETH
- All swap functionality including Permit2 signatures work the same way on Monad as on other chains

