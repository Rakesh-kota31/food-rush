import RestaurantCard,{ withAreaLabel } from "./RestaurantCard";
import { useState, useEffect} from "react";
import Shimmer from "./Shimmer";
import {Link} from "react-router-dom";

const BodyComponent = () => {
    const [restaurants, setRestaurants] = useState([]);
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    const [searchInput, setSearchInput] = useState("");

    const RestaurantCardArea = withAreaLabel(RestaurantCard);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const jsonData = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.971599&lng=77.594566&page_type=DESKTOP_WEB_LISTING");
        const data = await jsonData.json();
        
        //console.log(data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)
        setRestaurants(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        setFilteredRestaurants(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
        console.log(data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
    }

    return restaurants.length === 0 ? <Shimmer/> :(
        <div className="body">
            <div className="filter-container">  
                <div className="search-container">
                    <input 
                        type="text" 
                        className="search-input" 
                        placeholder="Search for Restaurants" 
                        value={searchInput} 
                        onChange={(e) => {
                            setSearchInput(e.target.value);
                            if (e.target.value === "") {
                                setFilteredRestaurants(restaurants);
                            }
                        }}
                    />
                    <button 
                        className="search-button" 
                        onClick={() => 
                            setFilteredRestaurants(restaurants.filter(res => res.info.name.toLowerCase().includes(searchInput.toLowerCase())))
                        }>Search
                    </button>
                </div>
                <button 
                    className="filter-button" 
                    onClick={() => {
                            setFilteredRestaurants(restaurants.filter(res => res.info.avgRating > 4.0));
                        }       
                    }>Top Rated Restaurants
                </button>
            </div>
            <div className="restaurant-list">   
                {filteredRestaurants.map((restaurant, index) => (
                    <Link to={"/restaurants/" + restaurant?.info?.id} key={restaurant?.info?.id} className="link-component">
                        <RestaurantCardArea
                            restaurant = {restaurant}
                        />
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default BodyComponent;

