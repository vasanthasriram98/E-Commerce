import React from "react";
import './Home.css';
import Product from './Product'

export default function Home() {
    return (
        <div className="home">
            <div className="home__container">
                <img src="https://cdn.pixabay.com/photo/2022/03/24/22/57/online-shop-7090027_1280.png" alt="" className="home__image" />
                <div className="home_row">
                    <Product 
                        id="women-hand-bag"
                        title="Lavie Women's Ushawu Small Satchel Handbag for Women Satchel Bag for Work"
                        amount="30"
                        unit="$"
                        rating={4}
                        image="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRIeXwcUi0c66IdB_pBgbvhOAjeqLDwgtAoEMKDFvGUyYmV7xCZo2FA7W73W4tgpulRSwoJpvw"
                    />
                    <Product 
                    id="book"
                    title="The Power of Your Subconscious Mind (2020 Edition)"
                    amount="199"
                    unit="$"
                    rating={5}
                    image="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR2kGKwvBy0fc1KZmkzwsfm4mE7OSzvgHJ9DK3NBR0z8Jee_yNvk1tVyRsXbGuOJ608JnlOfjWH"
                    />
                </div>
                <div className="home_row">
                    <Product 
                    id="oven"
                    title="Morphy Richards 20R Otg Oven For Kitchen, Cooking Range With Oven And Grill For Baking, Tandoor, Rotisserie Function, Manual, 1400 Watts, 20L"
                    amount="3,299"
                    unit="$"
                    rating={4}
                    image="https://m.media-amazon.com/images/I/61myGgdwfkL._SX679_.jpg"
                    />
                    <Product 
                    id="speaker"
                    title="Portronics SoundDrum P 20W Portable Bluetooth Speaker with 6-7 hrs Playback Time, Handsfree Calling, USB Slot, Aux-in Port, Type C Charging (Black)"
                    amount="1,999"
                    unit="$"
                    rating={4}
                    image="https://m.media-amazon.com/images/I/71zoEeTAszL._SX679_.jpg"
                    />
                    <Product 
                    id="apple-ipad"
                    title="Apple iPad Pro [13″] (M5): Ultra Retina XDR Display, [256GB], 12MP Front Camera / 12MP Back Camera, LiDAR Scanner, Wi-Fi 7 with Apple N1, Face ID, All-Day Battery Life — Space Black"
                    amount="1,29,900"
                    unit="$"
                    rating={5}
                    image="https://m.media-amazon.com/images/I/71Y-+hB2I5L._SX679_.jpg"
                    />
                </div>
                <div className="home_row">
                    <Product 
                    id="samsung-television"
                    title="Samsung 138 cm (55 inches) Vision AI 4K Ultra HD Smart QLED TV QA55QEF1AULXL"
                    amount="43,990"
                    unit="$"
                    rating={4}
                    image="https://m.media-amazon.com/images/I/41NqTu78e-L._SX300_SY300_QL70_ML2_.jpg"
                    />
                </div>
            </div>
        </div>
    )
}