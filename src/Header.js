import React from "react";
import './Header.css'
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import StorefrontIcon from '@mui/icons-material/Storefront';
import SearchIcon from '@mui/icons-material/Search';
import { Link } from "react-router-dom";
import { useStateValue } from "./StateProvider";


export default function Header() {

    const [{basket}, dispatch] = useStateValue();
    return (
        <div className="header">
            <Link to="/" style={{ textDecoration: "none" }}> // By default Link will have underline,to remove it we are using this textDecoration style
            <div className='header_logo'>
                <StorefrontIcon className='header__logoImage' fontSize='large' />
                <h2 className='header__logoTitle'>eSHOP</h2>
            </div>
            </Link>
            <div className='header_search'>
                <input type='text' className='header__searchInput'></input>
                <SearchIcon className='header__logoSearch' />
            </div>
            <div className="header_nav">
                <Link to="/login" style={{textDecoration:"none"}}>
                <div className="nav_item">
                    <span className="navItemLineOne">Hello Guest</span>
                    <span className="navItemLineTwo">Sign In</span>
                </div>
                </Link>
                <div className="nav_item">
                    <span className="navItemLineOne">Your</span>
                    <span className="navItemLineTwo">Shop</span>
                </div>
                <Link to="/checkout" style={{textDecoration:"none"}}>
                <div className="nav_itemBasket">
                    <ShoppingBasketIcon className="itemBasket" />
                    <span className="navItemLineTwo nav__basketCount">{basket.length}</span>
                </div>
                </Link>
            </div>
        </div>
    )
}