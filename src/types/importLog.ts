interface ImportLog {
    filename: string
    transaction_count: number
    uncategorized_count: number
}

interface ImportLogCreate extends ImportLog {}

interface ImportLogResponse extends ImportLog {
    id: number
    imported_at: string
}