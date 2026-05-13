import api from ".";
import type { ImportLog, ImportLogResponse } from "../types/importLog";

export async function list_imports() {
    try {
        const response = await api.get<ImportLog[]>('/api/imports')
        return response.data
    } catch (error) {
        console.log(error)
    }
}

export async function add_csv(csv: File) {
    const formData = new FormData()
    formData.append('csv', csv)

    const response = await api.post<ImportLogResponse>('/api/imports', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })

    return response.data
}