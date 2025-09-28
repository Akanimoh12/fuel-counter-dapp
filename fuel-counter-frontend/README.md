# Fuel Counter DApp

A simple counter decentralized application built with Fuel/Sway smart contract and React frontend.

## Features

- **Smart Contract Functions:**
  - Initialize counter with a value
  - Increment counter by any amount
  - Decrement counter by any amount (with underflow protection)
  - Get current counter value

- **Frontend Features:**
  - Connect to Fuel Wallet
  - Interactive UI for all contract functions
  - Real-time counter value updates
  - Error handling and loading states

## Prerequisites

1. [Node.js](https://nodejs.org/) (v18 or later)
2. [Fuel Wallet](https://wallet.fuel.network/) browser extension (**Required**)
3. Some testnet ETH (get from [Fuel Testnet Faucet](https://faucet-testnet.fuel.network/))

## Network

This DApp connects to **Fuel Testnet** with the following details:
- **Network:** Fuel Testnet  
- **RPC URL:** `https://testnet.fuel.network/v1/graphql`
- **Faucet:** https://faucet-testnet.fuel.network/
- **Explorer:** https://app-testnet.fuel.network/

## Quick Start

### 1. Install Fuel Wallet

Install the [Fuel Wallet browser extension](https://wallet.fuel.network/) and create/import an account.

### 2. Get Testnet Funds

Visit the [Fuel Testnet Faucet](https://faucet-testnet.fuel.network/) and get some testnet ETH for your wallet address.

### 3. Use the Deployed Contract

The contract is already deployed to Fuel testnet:

**Contract ID:** `0xac9b60f58b47e46d6c9d75ec81fae09c812a7590aa1a152cf06cc3f65eba9262`
**Explorer:** https://app-testnet.fuel.network/contract/0xac9b60f58b47e46d6c9d75ec81fae09c812a7590aa1a152cf06cc3f65eba9262

The frontend is already configured to use this deployed contract.

### 4. Run the Frontend

```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## Usage

1. **Connect Wallet**: Click "Connect Wallet" to connect your Fuel Wallet or use the development wallet
2. **Initialize**: Set an initial value for the counter
3. **Increment**: Add any positive amount to the counter
4. **Decrement**: Subtract any amount from the counter (won't go below 0)
5. **Refresh**: Get the current counter value

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
