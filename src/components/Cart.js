import { useSelector, useDispatch } from "react-redux";
import ItemCard from "./ItemCard";
import { clearCart } from "../utils/cartSlice";


const Cart = () => {

    const cartItems = useSelector((store) => store.cart.items);

    const dispatch = useDispatch();

    const handleClearCart = () => {
        dispatch(clearCart());
    }

    return (
        <div>
            <h1 className="cart">Cart</h1>
            <button className="clear-cart-button" onClick={handleClearCart}>Clear Cart</button>
            {cartItems.length === 0 && 
                <div>
                    <p>Your cart is empty.</p>
                </div>
            }
            {cartItems.length > 0 && 
                <div>
                    {cartItems.map(
                        (item, index) => <ItemCard key={index} value={item} />
                    )}
                </div>
            }
        </div>
    )
}
export default Cart;