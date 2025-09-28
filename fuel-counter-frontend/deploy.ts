import { Provider, Wallet } from 'fuels';
import { CounterContractFactory } from './src/contracts';

async function deployContract() {
  try {
    // Connect to the local Fuel node
    const provider = new Provider('http://127.0.0.1:4000/v1/graphql');
    
    // Create a wallet with a private key (use your own for production)
    const wallet = Wallet.fromPrivateKey('0xa449b1ffee0e2205fa924c6740cc48b3b473aa28587df6dab12abc245d1f5298', provider);
    
    console.log('Deploying contract with wallet:', wallet.address.toString());
    
    // Deploy the contract
    const factory = new CounterContractFactory(wallet);
    const { contractId, waitForResult } = await factory.deploy();
    
    console.log('Contract deployment transaction sent...');
    const { contract } = await waitForResult();
    
    console.log('✅ Contract deployed successfully!');
    console.log('Contract ID:', contract.id.toString());
    console.log('Contract Address:', contract.id.toB256());
    
    // Test the contract
    console.log('\n🧪 Testing contract functions...');
    
    // Initialize counter
    console.log('Initializing counter with value 10...');
    const { waitForResult: waitInit } = await contract.functions.initialize_counter(10).call();
    const initResult = await waitInit();
    console.log('Initialize result:', initResult.value.toString());
    
    // Get counter value
    const { waitForResult: waitGet1 } = await contract.functions.get_counter().call();
    const getResult = await waitGet1();
    console.log('Current counter value:', getResult.value.toString());
    
    // Increment counter
    console.log('Incrementing counter by 5...');
    const { waitForResult: waitInc } = await contract.functions.increment_counter(5).call();
    const incResult = await waitInc();
    console.log('Increment result:', incResult.value.toString());
    
    // Get counter value again
    const { waitForResult: waitGet2 } = await contract.functions.get_counter().call();
    const getResult2 = await waitGet2();
    console.log('Counter value after increment:', getResult2.value.toString());
    
    // Decrement counter
    console.log('Decrementing counter by 3...');
    const { waitForResult: waitDec } = await contract.functions.decrement_counter(3).call();
    const decResult = await waitDec();
    console.log('Decrement result:', decResult.value.toString());
    
    // Get final counter value
    const { waitForResult: waitFinal } = await contract.functions.get_counter().call();
    const finalResult = await waitFinal();
    console.log('Final counter value:', finalResult.value.toString());
    
    console.log('\n📋 Update your App.tsx with this CONTRACT_ID:');
    console.log(`const CONTRACT_ID = '${contract.id.toB256()}'`);
    
  } catch (error) {
    console.error('❌ Deployment failed:', error);
    process.exit(1);
  }
}

// Run the deployment
deployContract();