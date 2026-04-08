import { useEffect } from "react";
import { useState } from "react";
import getAllProducts from "../services/FakeStoreAPI"
import Card from "../components/Card";
import type Product from "../types/product";

export default function Shop(){
    // State Hooks
    const [products, setProducts] = useState<Array<Product>>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        // Async IIFE that retrieves products
        (async () => {
            try{
                setLoading(true);
                const data = await getAllProducts();
                setProducts(data);
            }
            catch(err){
                setError(err as Error);
                console.log(err);
            }
            finally{
                setLoading(false);
            }
        })();
    }, []);

    
    return <>
    <h1>Shop</h1>
    {loading ? <h3>Content Loading ...</h3> : (error) ?
               <h3>An error has occured</h3> :
               <div className="shop-grid">
                {products.map((product) => <Card key={product.id}
                                                id={product.id}
                                                title={product.title}
                                                description={product.description}
                                                price={product.price}
                                                category={product.category}
                                                image={product.image}
                                                rating={product.rating}/>)}
    </div>

    }

    </>
}