import { CDN_URL } from "../utils/constants";
// <h4 className="restaurant-cuisines">Cuisines: {cuisines}</h4>
const RestaurantCard = (props) => {
    const {restaurant} = props;
    return (
        <div className="restaurant-card">
            <div className="restaurant-image-container">
                <img className="restaurant-image" alt="Not Rendered" src={CDN_URL + restaurant.info.cloudinaryImageId} />
            </div>
            <div className="restaurant-details">
                <h3 className="restaurant-name">{restaurant?.info?.name}</h3>
                <h4 className="restaurant-rating">Rating: {restaurant.info.avgRating}</h4>
                <h4 className="restaurant-delivery-time">Delivery Time: {restaurant.info.sla.deliveryTime}</h4>
                
                <h4 className="restaurant-cost-for-two">{restaurant.info.costForTwo}</h4>
                <h4 className="restaurant-area-name">{restaurant.info.areaName}</h4>
            </div>
        </div>
    )
}

export default RestaurantCard;