import RestaurantCard from "./RestaurantCard";
import { useState} from "react";
import {restData} from "../utils/restData"

const BodyComponent = () => {
    const [restaurants, setRestaurants] = useState(restData);
    return (
        <div className="body">
            <div className="filter-container">  
                <button className="filter-button" onClick={
                    () => {
                        setRestaurants(restaurants.filter(res => res.info.avgRating > 4.0));
                    }
                }>Top Rated Restaurants</button>
            </div>
            <div className="restaurant-list">   
                {restaurants.map((restaurant, index) => (
                    <RestaurantCard
                        key={restaurant?.info?.id}
                        name={restaurant?.info?.name}
                        deliveryTime={restaurant.info.sla.deliveryTime}
                        ratings={restaurant.info.avgRating}   
                        image={restaurant.info.cloudinaryImageId}
                    />
                ))}
            </div>
        </div>
    )
}

export default BodyComponent;