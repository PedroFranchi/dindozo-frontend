import api from './index'
import type { Rule, RuleCreate, RuleResponse } from '../types/rule'

export async function list_rules() {
    try {
        const response = await api.get<Rule[]>('/api/rules')
        return response.data
    } catch (error) {
        console.log(error)
    }

}

export async function add_rule(rule: RuleCreate) {
    try {
        const response = await api.post<RuleResponse>('/api/rules', rule)
        return response.data
    } catch (error) {

    }
}

export async function remove_rule(id: number) {
    try {
        const response = await api.delete(`/api/rules/${id}`)
        return response.data
    } catch (error) {
        console.log(error)
    }

}