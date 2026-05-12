interface Rule {
    keyword: string
    category_id?: number
}

interface RuleCreate extends Rule {}

interface RuleResponse extends Rule {
    id: number
    created_at: string
}