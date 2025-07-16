import ItemCard from "./ItemCard";
import {useState} from "react";

const MenuItemCard = (props) => {
    const {data} = props;
    
    //console.log(data);
    return (
        <div>
            {
                <div className="items-container">
                        {
                            data.card.card.itemCards.map(item => (
                            <ItemCard key={item.card.info.id} value={item}/>
                            ))
                        }
                </div>
            }
        </div>
    )
}







/*const MenuItemCard = (props) => {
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
}*/

export default MenuItemCard;