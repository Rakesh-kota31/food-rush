import { LOGO_URL } from "../utils/constants";
import {useState} from "react"
import {Link} from  "react-router-dom";

const HeaderComponent = () => {
    const [loginbtn, setLoginBtn] = useState("Login");
    return (
        <div className="header">
            <div className="logo-container">
                <img className="logo" alt="Not Rendered"  src={LOGO_URL} />
            </div>
            <div className="nav-container">
                <ul className="nav-list">
                    <li ><Link to="/home">Home</Link></li>
                    <li ><Link to="/about">About</Link></li>
                    <li ><Link to="/contact">Contact</Link></li>
                    <li ><Link to="/cart">Cart</Link></li>
                </ul>
                <button className="login-button" onClick={
                    () => {
                        setLoginBtn(loginbtn === "Login" ? "Logout" : "Login");
                    }
                }>{loginbtn}</button>
            </div>
        </div>
    )
}

export default HeaderComponent;