export interface GroceryItem {
    id:number;
    name:string;
    category:string;
    quantity:number; 
}
 export interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onChange: (value: string) => void;
}


export interface NavLinkItem {
  name: string;
  path: string;
}

export interface Grocery {
  id: string;
  name: string;
  quantity: number;
  category: string;
}
export interface GroceryListProps {
  groceries: Grocery[];
  onDelete: (id: number ) => void;
}
