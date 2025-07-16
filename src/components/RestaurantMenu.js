import Shimmer from "./Shimmer";
import {useParams} from "react-router-dom";
import MenuItemCard from "./MenuItemCard";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import {useState} from "react";

const RestaurantMenu = () => {
    const {resID} = useParams();

    const resInfo = useRestaurantMenu(resID);

    const [status, setStatus] = useState(-1);

    const handleClick = (index) => {
        if(status === index)
        {
            setStatus(-1);
        }
        else
        {
            setStatus(index);
        }
    }

    if (resInfo === null) return <Shimmer />;

    const {name, totalRatingsString, areaName} = resInfo?.cards[2]?.card?.card?.info;
    const categories = resInfo?.cards[4].groupedCard.cardGroupMap.REGULAR.cards.filter(item => item.card.card["@type"] === "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory");

    
    return (
        <div className="restaurant-menu">
            <h1 className="res-name">{name}</h1>
            <h2 className="res-area">{areaName} : {totalRatingsString}</h2>
            <div className="category">
                {
                    categories.map((c, index) => (
                        <div className="head-container" key={c.card.card.title} >
                            <div className = "head" onClick={() => handleClick(index)}>
                                <span className="category-title">{c.card.card.title}</span>
                                <span>🔽</span>
                            </div>
                            <div>
                                 {status === index && <MenuItemCard data = {c}/>}
                            </div>
                        </div>
                    ))
                }
                </div>
            </div>
    )
}

export default RestaurantMenu;