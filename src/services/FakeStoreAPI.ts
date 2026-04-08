import type Product from "../types/product";

const URL: string = "https://fakestoreapi.com/products";

export default async function getAllProducts() : Promise<Product[]> {
    const response = await fetch(URL);
    if(!response.ok) throw new Error("Non 2xx status");
    const data = await response.json();
    return data;
}

