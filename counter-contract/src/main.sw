contract;

abi MyContract {

    #[storage(write)]
    fn initialize_counter(value: u64) -> u64;
    
    #[storage(read, write)]
    fn increment_counter(amount: u64) -> u64;

    #[storage(read, write)]
    fn decrement_counter(amount: u64) -> u64;

    #[storage(read)]
    fn get_counter() -> u64;


}

storage {
    counter: u64 = 0,
}

impl MyContract for Contract {
    #[storage(write)]
    fn initialize_counter(value: u64) -> u64 {
        storage.counter.write(value);
        value
    }

    #[storage(read, write)]
    fn increment_counter(amount: u64) -> u64 {
        let incremented = storage.counter.read() + amount;
        storage.counter.write(incremented);
        incremented
    }

    #[storage(read, write)]
    fn decrement_counter(amount: u64) -> u64 {
        let current = storage.counter.read();
        let decremented = if current >= amount {
            current - amount
        } else {
            0
        };
        storage.counter.write(decremented);
        decremented
    }

    #[storage(read)]
    fn get_counter() -> u64 {
        storage.counter.read()
    }
}
