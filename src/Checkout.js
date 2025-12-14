import React from "react";
import './Checkout.css'
import { CheckoutProduct } from "./CheckoutProduct";
import SubTotal from "./SubTotal";
import { useStateValue } from "./StateProvider";

export default function Checkout() {

    const [{basket}, dispatch] = useStateValue();
    return(
        <div className="checkout">
            <div className="checkout__left">
                <img src="https://m.media-amazon.com/images/G/31/img23/Wireless/nbshagun/16thJuly/Banner_1.gif" alt="" className="checkout_ad" />
                <div>
                    <h1 className="checkout_title">Your Shopping Basket</h1>
                    {
                        basket.map((item)=>{
                            return <CheckoutProduct
                            id= {item.id}
                            title = {item.title}
                            amount = {item.amount}
                            unit = {item.unit}
                            rating = {item.rating}
                            image = {item.image}
                            />
                        })
                    }
                </div>
            </div>

            <div className="checkout__right">
                <SubTotal />
            </div>
        </div>
    )
}