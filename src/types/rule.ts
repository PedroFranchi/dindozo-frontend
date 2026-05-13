export interface Rule {
    keyword: string
    category_id?: number
}

export interface RuleCreate extends Rule {}

export interface RuleResponse extends Rule {
    id: number
    created_at: string
}