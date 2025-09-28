declare global {
  interface Window {
    fuel?: {
      connect(): Promise<boolean>;
      disconnect(): Promise<boolean>;
      isConnected(): Promise<boolean>;
      accounts(): Promise<string[]>;
      currentAccount(): Promise<string | null>;
      getWallet(address: string): Promise<{
        address: string;
        privateKey: string;
      }>;
    };
  }
}

export {};