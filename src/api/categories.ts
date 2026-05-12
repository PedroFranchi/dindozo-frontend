import api from "./index"
import type { Category, CategoryCreate, CategoryResponse } from "../types/category"

export async function list_categories() {
    try {
        const response = await api.get<Category[]>('/api/categories')
        return response.data
    } catch (error) {
        console.log(error)
    }
}

export async function fetch_category(id: number) {
    try {
        const response = await api.get<Category>(`/api/categories/${id}`)
        return response.data
    } catch (error) {
        console.log(error)
    }
}


export async function add_category(category: CategoryCreate) {
    try {
        const response = await api.post<CategoryResponse>('/api/categories', category)
        return response.data
    } catch (error) {
        console.log(error)
    }
}

export async function remove_category(id: number) {
    try {
        const response = await api.delete<Category>(`/api/categories/${id}`)
        return response.data
    } catch (error) {
        console.log(error)
    }
}



