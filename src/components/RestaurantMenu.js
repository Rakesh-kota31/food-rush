import {useState, useEffect} from "react";
import {RESTAURANT_MENU_URL} from "../utils/constants";
import Shimmer from "./Shimmer";
import {useParams} from "react-router-dom";
import MenuItemCard from "./MenuItemCard";

const RestaurantMenu = () => {
    const [resInfo, SetResInfo] = useState(null);

    const {resID} = useParams();
    console.log(resID);
    useEffect(() => {
        fetchMenu();

        return (
            console.log("ending")
        )
    }, []);

    const fetchMenu = async () => {
        const data = await fetch(RESTAURANT_MENU_URL + resID);
        const json = await data.json();
        console.log(json);
        SetResInfo(json.data);
    }
    if (resInfo === null) return <Shimmer />;


    //const [name, totalRatingsString, areaName] = resInfo?.cards[2]?.card?.card?.info;
    const name = resInfo?.cards[2]?.card?.card?.info.name;
    const totalRatingsString = resInfo?.cards[2]?.card?.card?.info.totalRatingsString;
    const areaName = resInfo?.cards[2]?.card?.card?.info.areaName;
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
                            name = {item.card.info.name}
                            description = {item.card.info.description}
                            isVeg = {item.card.info.isVeg}
                            imageId = {item.card.info.imageId}
                            price = {item.card.info.price}
                        />
                    ))
                }
            </div>
        </div>
    )
}

export default RestaurantMenu;