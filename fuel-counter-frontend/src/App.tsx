import { useIsConnected, useConnect } from '@fuels/react';
import { Connected } from './Connected';
import './App.css';

function App() {
  const { isConnected } = useIsConnected();
  const { connect, isPending: isConnecting } = useConnect();

  if (!isConnected) {
    return (
      <div className="App">
        <header className="header">
          <h1>🔥 Fuel Counter DApp</h1>
          <p>Connect your Fuel Wallet to interact with the deployed counter contract</p>
        </header>
        <div className="connect-section">
          <button
            type="button"
            onClick={() => {
              connect(undefined);
            }}
            className="connect-btn"
            disabled={isConnecting}
          >
            {isConnecting ? 'Connecting...' : 'Connect Fuel Wallet'}
          </button>
          <p className="connect-info">
            Make sure you have the Fuel Wallet extension installed and funded with testnet tokens
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <Connected />
    </div>
  );
}

export default App;
