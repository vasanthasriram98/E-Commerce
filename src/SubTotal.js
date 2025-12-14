import React from "react";
import './SubTotal.css';
import CurrencyFormat from 'react-currency-format';
import { useStateValue } from "./StateProvider";
import { getSubTotalOfBasket } from "./reducer";

export default function SubTotal() {
    const [{basket}, dispatch] = useStateValue();
    return (
        <div className="subtotal">
            <CurrencyFormat
                renderText={(value) => (
                    <>
                        <p>
                            Subtotal({basket.length} items): <strong>${value}</strong>
                        </p>
                        <small className="subtotal__gift">
                            <input type="checkbox"></input> this order contains a gift
                        </small>
                    </>
                )}
                decimalScale={2}
                value={getSubTotalOfBasket(basket)}
                displayType="text"
                thousandSeparator={true}
            />
            <button >Proceed to Checkout</button>
        </div>
    )
}