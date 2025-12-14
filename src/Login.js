import React, {useState} from "react";
import './Login.css'
import { Link, useNavigate } from "react-router-dom";
import StorefrontIcon from '@mui/icons-material/Storefront';
import { auth } from './firebase';

export default function Login() {
    const history = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const singIn = e => {
        e.preventDefault();

        auth
            .signInWithEmailAndPassword(email,password)
            .then( auth => {
                history('/');
            })
            .catch( error => {
                alert(error)
            })
    }

    const register = e => {
        e.preventDefault();

        auth
            .createUserWithEmailAndPassword(email,password)
            .then( auth => {
                if(auth) {
                    history('/');
                }
            })
            .catch( error => {
                alert(error)
            })
    }

    return(
        <div className="login">
            <Link to='/' style={{textDecoration: "none"}}>
               <div className="login__logo">
                <StorefrontIcon className="login__logoImage" fontSize="large"></StorefrontIcon>
                <h2 className="login__logoTitle">eShop</h2>
               </div>
            </Link>

            <div className="login__container">
                <h1>Sign In</h1>

                <form>
                    <h5>E-mail</h5>
                    <input value={email} type="text" onChange={e => setEmail(e.target.value)} />

                    <h5>Password</h5>
                    <input value={password} type="password" onChange={e => setPassword(e.target.value)} />

                    <button className="login__signInButton" onClick={singIn}>Sign In</button>
                </form>

                <p>
                    By signing in you agree to the terms and conditions of use and sale of our eShop website. Please see our privacy notice, our cookies notice and our interest based ads notice.
                </p>

                <button className="login__registerButton" onClick={register}>Create Your eShop Account</button>
            </div>
        </div>
    )
}