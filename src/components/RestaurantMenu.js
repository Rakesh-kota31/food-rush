import Shimmer from "./Shimmer";
import {useParams} from "react-router-dom";
import MenuItemCard from "./MenuItemCard";
import useRestaurantMenu from "../utils/useRestaurantMenu";

const RestaurantMenu = () => {
    const {resID} = useParams();

    const resInfo = useRestaurantMenu(resID);
    
    if (resInfo === null) return <Shimmer />;

    const {name, totalRatingsString, areaName} = resInfo?.cards[2]?.card?.card?.info;
    const items = resInfo?.cards[4].groupedCard.cardGroupMap.REGULAR.cards[1].card.card.itemCards;
    
    return (
        <div className="restaurant-menu">
            <h1>{name}</h1>
            <h2>{areaName} : {totalRatingsString}</h2>
            <div className="menu-items-container">
                {
                    items.map((item) => (
                        <MenuItemCard 
                            key = {item.card.info.id}
                            value = {item}
                        />
                    ))
                }
            </div>
        </div>
    )
}

export default RestaurantMenu;