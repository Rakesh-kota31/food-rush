import { LOGO_URL } from "../utils/constants";
import {useState} from "react"
const HeaderComponent = () => {
    const [loginbtn, setLoginBtn] = useState("Login");
    return (
        <div className="header">
            <div className="logo-container">
                <img className="logo" alt="Not Rendered"  src={LOGO_URL} />
            </div>
            <div className="nav-container">
                <ul className="nav-list">
                    <li className="nav-item">Home</li>
                    <li className="nav-item">About</li>
                    <li className="nav-item">Contact</li>
                    <li className="nav-item">Cart</li>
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