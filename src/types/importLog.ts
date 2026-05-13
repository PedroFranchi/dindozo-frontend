export interface ImportLog {
    filename: string
    transaction_count: number
    uncategorized_count: number
}

export interface ImportLogCreate extends ImportLog {}

export interface ImportLogResponse extends ImportLog {
    id: number
    imported_at: string
}