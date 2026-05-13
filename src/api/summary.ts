import api from './index'
import type { Summary } from '../types/summary'

export async function fetch_summary(month?: number, year?: number) {
    try{
        const response = await api.get<Summary>('/api/summary/', {params:{year: year, month: month}})
        return response.data
    } catch (error) {
        console.log(error)
    }
}