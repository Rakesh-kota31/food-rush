import {MENU_ITEM_IMAGE_URL} from "../utils/constants";

const MenuItemCard = (props) => {
    const {value} = props;
    const {name, description, isVeg, imageId, price} = value.card.info;

    return (
        <div className="menu-item-card">
            <div className="menu-item-card-details">
                <h3>{name} - Rs.{price/100}</h3>
                <p>{description}</p>
                <p>{(isVeg === 1) ? "Veg" : "NonVeg"}</p>
            </div>
            <div className="menu-item-image-container">
                <img className="menu-item-image" src={MENU_ITEM_IMAGE_URL + imageId} alt="Not Rendered"/>
            </div>
        </div>
    )
}

export default MenuItemCard;