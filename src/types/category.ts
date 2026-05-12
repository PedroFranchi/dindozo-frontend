export interface Category {
  name: string;
  color: string;
  icon: string; 
}

export interface CategoryCreate extends Category {}

export interface CategoryResponse extends Category {
    id: number
    created_at: string
}