export default interface Product{
    id: string | number,
    title: string,
    description: string,
    price: number,
    category: string,
    image: string,
    rating: Record<number, number>
}