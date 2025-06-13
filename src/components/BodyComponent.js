import RestaurantCard from "./RestaurantCard";
import { useState, useEffect} from "react";
import Shimmer from "./Shimmer";

const BodyComponent = () => {
    const [restaurants, setRestaurants] = useState([]);
    const [filteredRestaurants, setFilteredRestaurants] = useState([]);
    const [searchInput, setSearchInput] = useState("");

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const jsonData = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.971599&lng=77.594566&page_type=DESKTOP_WEB_LISTING");
        const data = await jsonData.json();
        
        console.log(data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants)
        setRestaurants(data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
        setFilteredRestaurants(data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
    }

    const fetchMoreData = async () => {
        const jsonData = await fetch("https://www.swiggy.com/api/seo/getListing?lat=12.960059122809971&lng=77.57337538383284&apiV2=true");
        const data = await jsonData.json();
        
        console.log(data)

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
                    <RestaurantCard
                        key={restaurant?.info?.id}
                        name={restaurant?.info?.name}
                        deliveryTime={restaurant.info.sla.deliveryTime}
                        ratings={restaurant.info.avgRating}   
                        cuisines={restaurant.info.cuisines.join(", ")}
                        costForTwo={restaurant.info.costForTwo}
                        image={restaurant.info.cloudinaryImageId}
                        areaName={restaurant.info.areaName}
                    />
                ))}
            </div>
            <div className="show-more container">
                <button className="show-more-button" onClick={() => {
                    fetchMoreData()
                }}>Show More Restaurants</button>
            </div>
        </div>
    )
}

export default BodyComponent;