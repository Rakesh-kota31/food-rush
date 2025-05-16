import RestaurantCard from "./RestaurantCard";
import { restaurantsData } from "../utils/restaurantsData";

const BodyComponent = () => {
    return (
        <div className="body">
            <div className="search-container">  
                <h5 className="search">Search</h5>
            </div>
            <div className="restaurant-list">   
                {restaurantsData.map((restaurant, index) => (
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