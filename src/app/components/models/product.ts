import { Category } from "./category";
import { Supplier } from "./supplier";

export interface Product {
    id?: number;
    name: string;
    description: string;
    price: number;
    quantity: number;
    category: Category;   // A product has a nested Category object
    supplier: Supplier;   // A product has a nested Supplier object
  }