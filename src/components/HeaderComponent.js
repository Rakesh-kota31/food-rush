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
                    <li ><Link to="/home" className="link-component">Home</Link></li>
                    <li ><Link to="/about" className="link-component">About</Link></li>
                    <li ><Link to="/contact" className="link-component">Contact</Link></li>
                    <li ><Link to="/cart" className="link-component">Cart</Link></li>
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