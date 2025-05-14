import React from "react";
import ReactDOM from "react-dom/client";

/*
    AppComponent
    - Header Component
        - Logo
        - Navigation
    - Body Component
        - Search 
        - RestaurantList
            - RestaurantCard
                - RestaurantImage
                - RestaurantName
                - RestaurantRating
                - RestaurantCuisine
                - RestaurantDeliveryTime
    - Footer Component
        - Links

*/

const HeaderComponent = () => {
    return (
        <div className="header">
            <div className="logo-container">
                <img className="logo" alt="Not Rendered"  src="https://images-platform.99static.com//Ba6VdSQsbU4OpiyQEzLi7yHy9KQ=/440x521:1494x1575/fit-in/500x500/99designs-contests-attachments/127/127439/attachment_127439993" />
            </div>
            <div className="nav-container">
                <ul className="nav-list">
                    <li className="nav-item">Home</li>
                    <li className="nav-item">About</li>
                    <li className="nav-item">Contact</li>
                    <li className="nav-item">Cart</li>
                </ul>
            </div>
        </div>
    )
}

const restaurantsData = [
    {
        name: "KFC",
        Rating: 4.4,
        Cuisine: "Fast Food",
        DeliveryTime: "30 mins",
        image: "https://images-platform.99static.com//Ba6VdSQsbU4OpiyQEzLi7yHy9KQ=/440x521:1494x1575/fit-in/500x500/99designs-contests-attachments/127/127439/attachment_127439993"
    },
    {
        name: "Dominos",
        Rating: 4.5,
        Cuisine: "Fast Food",
        DeliveryTime: "30 mins",
        image: "https://images-platform.99static.com//Ba6VdSQsbU4OpiyQEzLi7yHy9KQ=/440x521:1494x1575/fit-in/500x500/99designs-contests-attachments/127/127439/attachment_127439993"
    }
]

const RestaurantCard = (props) => {
    const {name, deliveryTime, ratings, cuisine, image} = props;
    return (
        <div className="restaurant-card">
            <img className="restaurant-image" alt="Not Rendered" src={image} />
            <h4>{name}</h4>
            <h5 >Rating: {ratings}</h5>
            <h5 >Cuisine: {cuisine}</h5>
            <h5 >Delivery Time: {deliveryTime}</h5>
        </div>
    )
}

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

const AppComponent = () => {
    return (
        <div>
            <HeaderComponent />
            <BodyComponent/>
        </div>
    )
}


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppComponent />);