import RestaurantCard from "./RestaurantCard";
import { restaurantsData } from "../utils/restaurantsData";
import { useState} from "react";

const BodyComponent = () => {
    const [restaurants, setRestaurants] = useState(restaurantsData);
    return (
        <div className="body">
            <div className="filter-container">  
                <button className="filter-button" onClick={
                    () => {
                        setRestaurants(restaurants.filter(res => res.Rating > 4.0));
                    }
                }>Top Rated Restaurants</button>
            </div>
            <div className="restaurant-list">   
                {restaurants.map((restaurant, index) => (
                    <RestaurantCard
                        key={index}
                        name={restaurant.name}
                        deliveryTime={restaurant.DeliveryTime}
                        ratings={restaurant.Rating}
                        cuisine={restaurant.Cuisine}
                        image={restaurant.image}
                    />
                ))}
            </div>
        </div>
    )
}

export default BodyComponent;