import {
  useAccount,
  useDisconnect,
  useWallet,
  useNetwork,
} from '@fuels/react';
import { Provider } from 'fuels';
import { useState, useEffect } from 'react';
import { CounterContract } from './contracts';
import './App.css';

// Contract ID deployed on Fuel testnet
const CONTRACT_ID = '0xac9b60f58b47e46d6c9d75ec81fae09c812a7590aa1a152cf06cc3f65eba9262';
const FUEL_TESTNET_URL = 'https://testnet.fuel.network/v1/graphql';
const EXPECTED_CHAIN_ID = 0; // Fuel Testnet chain ID

export function Connected() {
  const [loading, setLoading] = useState(false);
  const [counter, setCounter] = useState<number>(0);
  const [contract, setContract] = useState<CounterContract | null>(null);
  const [networkError, setNetworkError] = useState<string>('');

  const { disconnect } = useDisconnect();
  const { wallet } = useWallet();
  const { account } = useAccount();
  const { network } = useNetwork();

  // Check network and initialize contract
  useEffect(() => {
    const initContract = async () => {
      if (!wallet || !account) return;
      
      try {
        setNetworkError('');
        
        console.log('Current network:', network);
        
        // Create provider for Fuel Testnet
        const provider = new Provider(FUEL_TESTNET_URL);
        
        // Connect wallet to provider
        wallet.provider = provider;
        
        // Get wallet balance to verify connection
        const balance = await wallet.getBalance();
        console.log('Wallet balance:', balance.format());
        
        if (balance.isZero()) {
          setNetworkError('Your wallet has zero balance. Please get testnet ETH from https://faucet-testnet.fuel.network/');
        }
        
        // Create contract instance
        const contractInstance = new CounterContract(CONTRACT_ID, wallet);
        setContract(contractInstance);
        
        // Get initial counter value
        await getCounter(contractInstance);
      } catch (error) {
        console.error('Failed to initialize contract:', error);
        setNetworkError('Failed to connect to contract: ' + (error as Error).message);
      }
    };

    initContract();
  }, [wallet, account, network]);

  const getCounter = async (contractInstance?: CounterContract) => {
    const activeContract = contractInstance || contract;
    if (!activeContract) return;

    try {
      setLoading(true);
      const { value } = await activeContract.functions.get_counter().get();
      setCounter(value.toNumber());
    } catch (error) {
      console.error('Failed to get counter value:', error);
    } finally {
      setLoading(false);
    }
  };

  const initializeCounter = async () => {
    if (!contract) return;

    try {
      setLoading(true);
      const { waitForResult } = await contract.functions.initialize_counter(42).call();
      await waitForResult();
      await getCounter();
    } catch (error) {
      console.error('Failed to initialize counter:', error);
      alert('Failed to initialize counter. Make sure you have enough gas.');
    } finally {
      setLoading(false);
    }
  };

  const incrementCounter = async () => {
    if (!contract) return;

    try {
      setLoading(true);
      const { waitForResult } = await contract.functions.increment_counter(1).call();
      await waitForResult();
      await getCounter();
    } catch (error) {
      console.error('Failed to increment counter:', error);
      alert('Failed to increment counter. Make sure you have enough gas.');
    } finally {
      setLoading(false);
    }
  };

  const decrementCounter = async () => {
    if (!contract) return;

    try {
      setLoading(true);
      const { waitForResult } = await contract.functions.decrement_counter(1).call();
      await waitForResult();
      await getCounter();
    } catch (error) {
      console.error('Failed to decrement counter:', error);
      alert('Failed to decrement counter. Make sure you have enough gas.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <header className="header">
        <h1>🔥 Fuel Counter DApp</h1>
        <p>A simple counter contract on Fuel testnet</p>
      </header>

      <div className="connected-section">
        <div className="account-info">
          <h2>✅ Wallet Connected</h2>
          <p><strong>Account:</strong></p>
          <code>{account}</code>
          <p><strong>Network:</strong> {network ? `Chain ID ${network.chainId}` : 'Unknown'}</p>
          {network && network.url && (
            <p><strong>Provider:</strong> {network.url}</p>
          )}
          <button onClick={() => disconnect()} className="disconnect-btn">
            Disconnect
          </button>
        </div>

        {networkError && (
          <div className="error-section" style={{
            backgroundColor: '#ff6b6b', 
            color: 'white', 
            padding: '15px', 
            borderRadius: '8px', 
            margin: '10px 0'
          }}>
            <h3>⚠️ Notice</h3>
            <p>{networkError}</p>
          </div>
        )}

        <div className="contract-section">
          <h2>Counter Contract</h2>
          <div className="counter-display">
            <h3>Current Counter Value</h3>
            <div className="counter-value">
              {counter}
            </div>
            <button 
              onClick={() => getCounter()} 
              disabled={loading || !!networkError}
              className="refresh-btn"
            >
              {loading ? 'Loading...' : '🔄 Refresh'}
            </button>
          </div>

          <div className="actions">
            <h3>Actions</h3>
            <div className="button-group">
              <button 
                onClick={initializeCounter} 
                disabled={loading || !!networkError}
                className="action-btn initialize"
              >
                {loading ? 'Loading...' : 'Initialize Counter (42)'}
              </button>
              <button 
                onClick={incrementCounter} 
                disabled={loading || !!networkError}
                className="action-btn increment"
              >
                {loading ? 'Loading...' : '+ Increment (+1)'}
              </button>
              <button 
                onClick={decrementCounter} 
                disabled={loading || !!networkError}
                className="action-btn decrement"
              >
                {loading ? 'Loading...' : '- Decrement (-1)'}
              </button>
            </div>
          </div>

          <div className="contract-info">
            <h3>Contract Details</h3>
            <p><strong>Contract ID:</strong></p>
            <code>{CONTRACT_ID}</code>
            <p><strong>Network:</strong> Fuel Testnet</p>
            <p><strong>Required Chain ID:</strong> {EXPECTED_CHAIN_ID}</p>
            <p><strong>Explorer:</strong></p>
            <a 
              href={`https://app.fuel.network/contract/${CONTRACT_ID}`}
              target="_blank" 
              rel="noopener noreferrer"
            >
              View on Fuel Explorer
            </a>
            <p><strong>Need testnet tokens?</strong></p>
            <a 
              href="https://faucet-testnet.fuel.network/"
              target="_blank" 
              rel="noopener noreferrer"
            >
              Get ETH from Fuel Faucet
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
