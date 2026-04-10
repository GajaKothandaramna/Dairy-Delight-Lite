export type ProductType = "Milk" | "Curd" | "Yogurt" | "Cheese" | "Paneer" | "Butter";


export interface Dairy {
id: number;
name: string;
type: ProductType;
price: number;
image: string;
lactoseFree?: boolean;
fatPercentage:number;
quantity?: number;
}