import api from './index'
import type { Summary, MonthlySummary } from '../types/summary'

export async function fetch_summary(month?: number, year?: number) {
    try {
        const response = await api.get<Summary>('/api/summary/', { params: { year, month } })
        return response.data
    } catch (error) {
        console.log(error)
    }
}

export async function fetch_monthly_summary() {
    try {
        const response = await api.get<MonthlySummary[]>('/api/summary/monthly')
        return response.data
    } catch (error) {
        console.log(error)
    }
}