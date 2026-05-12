export interface Transaction {
    date: string;
    description: string;
    amount: number;
    type: string;
    category_id?: number;
    origin: string;
    import_log_id?: number
}

export interface TransactionCreate extends Transaction {}

export interface TransactionResponse extends Transaction {
    id: number
    created_at: string    
}