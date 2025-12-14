import React from "react"
import './CheckoutProduct.css'
import { useStateValue } from "./StateProvider"

export function CheckoutProduct({ id, title, amount, unit, rating, image }) {
    const [{basket},dispatch] = useStateValue();

    const removeFromBasket = () => {
        dispatch({
            type: 'REMOVE_FROM_BASKET',
            id,
        })
    }
    return (
        <div className="checkout_product">
            <img src={image} alt="" className="product__image" />
            <div className="checkout__productInfo">
                <p className="product_title">{title}</p>
                <p className="product_price">
                    <small>{unit}</small>
                    <strong>{amount}</strong>
                </p>
                <p className="product_rating">
                    {
                        Array(rating).fill().map(() => (<p>⭐️</p>))
                    }
                </p>
                <button onClick={removeFromBasket}>Remove from basket</button>
            </div>


        </div>
    )
}