import { CDN_URL } from "../utils/constants";
// <h4 className="restaurant-cuisines">Cuisines: {cuisines}</h4>
const RestaurantCard = (props) => {
    const {name, deliveryTime, ratings, image, cuisines, costForTwo, areaName} = props;
    return (
        <div className="restaurant-card">
            <div className="restaurant-image-container">
                <img className="restaurant-image" alt="Not Rendered" src={CDN_URL+image} />
            </div>
            <div className="restaurant-details">
                <h3 className="restaurant-name">{name}</h3>
                <h4 className="restaurant-rating">Rating: {ratings}</h4>
                <h4 className="restaurant-delivery-time">Delivery Time: {deliveryTime}</h4>
                
                <h4 className="restaurant-cost-for-two">Cost for Two: ₹{costForTwo/100}</h4>
                <h4 className="restaurant-area-name">{areaName}</h4>
            </div>
        </div>
    )
}

export default RestaurantCard;