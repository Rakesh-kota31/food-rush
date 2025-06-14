import {useState, useEffect} from "react";
import {RESTAURANT_MENU_URL} from "../utils/constants";
import Shimmer from "./Shimmer";
import {useParams} from "react-router-dom";

const RestaurantMenu = () => {
    const [resInfo, SetResInfo] = useState(null);

    const {resId} = useParams();

    useEffect(() => {
        fetchMenu();
    }, []);

    const fetchMenu = async () => {
        const data = await fetch(RESTAURANT_MENU_URL + resId);
        const json = await data.json();
        console.log(json);
        SetResInfo(json.data);
    }
    if (resInfo === null) return <Shimmer />;


    //const [name, totalRatingsString, areaName] = resInfo?.cards[2]?.card?.card?.info;
    const name = resInfo?.cards[2]?.card?.card?.info.name;
    const totalRatingsString = resInfo?.cards[2]?.card?.card?.info.totalRatingsString;
    const areaName = resInfo?.cards[2]?.card?.card?.info.areaName;
    const items = resInfo?.cards[4].groupedCard.cardGroupMap.REGULAR.cards[2].card.card.itemCards;
    
    return (
        <div className="restaurant-menu">
            <h1>{name}</h1>
            <h2>{areaName} : {totalRatingsString}</h2>
            <ul>
            {
                items.map((item) => (
                    <li key={item.card.info.id}>
                        {item.card.info.name} : {item.card.info.defaultPrice/100 || item.card.info.price/100}
                    </li>
                ))
            }
            </ul>
        </div>
    )
}

export default RestaurantMenu;