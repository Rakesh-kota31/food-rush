import {MENU_ITEM_IMAGE_URL} from "../utils/constants";
import { useDispatch } from "react-redux"; 
import { addItem } from "../utils/cartSlice";



const ItemCard = (props) => {
    const {value} = props;
    const {name, description, isVeg, imageId, price, defaultPrice} = value.card.info;

    const dispatch = useDispatch();

    const handleAddItem = (item) => {
        dispatch(addItem(item));
    }

    return (
        <div className="menu-item-card">
            <div className="menu-item-card-details">
                <h3>{name} - Rs.{price/100 | defaultPrice/100}</h3>
                <p>{description}</p>
                <p>{(isVeg === 1) ? "Veg" : "NonVeg"}</p>
            </div>
            {
                imageId && <div className="menu-item-image-container">
                                <img className="menu-item-image" src={MENU_ITEM_IMAGE_URL + imageId} alt="Not Rendered"/>
                                <button className="item-add-button" onClick={
                                    () => {
                                        handleAddItem(value);
                                    }
                                }>Add</button>
                            </div>
            }
        </div>
    )
}

export default ItemCard;
