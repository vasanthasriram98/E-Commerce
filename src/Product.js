import React from "react";
import './Product.css'
import { useStateValue } from "./StateProvider";

export default function Product({id, title, unit, amount, rating, image}) {
    const [state, dispatch] = useStateValue();

    const addToBasket = () => {
        dispatch({
            type: 'ADD_TO_BASKET',
            item:{
                id: id,
                title: title,
                unit: unit,
                amount: amount,
                rating: rating,
                image: image,
            }
        })
    }
    return(
        <div className="product">
            <div className="productInfo">
                <p>{title}</p>
                <p className="product_price">
                    <small>{unit}</small>
                    <strong>{amount}</strong>
                    </p>
                <div className="product_rating">
                {
                    Array(rating).fill().map(()=> (<p>⭐️</p>))
                }
                </div>
            </div>
            <img src={image} alt="" className="product__image" />

            <button onClick={addToBasket}>Add to Basket</button>
        </div>
    )
}