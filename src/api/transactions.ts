import api from './index'
import type { Transaction, TransactionCreate, TransactionResponse } from '../types/transaction'


export async function list_transactions(skip?: number, limit?: number, month?: number, year?: number) {

    const params = {
        skip,
        limit,
        month,
        year
    }

    try {
        const response = await api.get<TransactionResponse[]>('/api/transactions', { params: params })
        return response.data
    } catch (error) {
        console.log(error)
    }

}

export async function fetch_transaction(id: number) {
    try {
        const response = await api.get<Transaction>(`/api/transactions/${id}`)
        return response.data
    } catch (error){
        console.log(error)
    }
}

export async function add_transaction(transaction: TransactionCreate) {
    try{
        const response = await api.post<TransactionResponse>('/api/transactions', transaction)
        return response.data
    } catch (error) {
        console.log(error)
    }
}

export async function count_transactions() {
    try {
        const response = await api.get<{total: number}>('/api/transactions/count')
        return response.data.total
    } catch (error) {
        console.log(error)
    }
}
