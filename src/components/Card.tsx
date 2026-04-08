import type Product from "../types/product"
import "../css/Card.css";

export default function Card({title, description, price, category, image, rating}: Product){
    return <div className="product">

        <img src={image}/>
        <div className="product-info">
            <h3>{title}</h3>
            <div className="product-category">Category</div>
            
        </div>
    </div>
}

function StarRating({rating} : {rating: number}){
    return <div className="star-container">
        
    </div>
}