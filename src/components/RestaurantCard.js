import { CDN_URL } from "../utils/constants"

const RestaurantCard = (props) => {
    const {restaurant} = props;
    return (
        <div className="restaurant-card">
            <div className="restaurant-image-container">
                <img className="restaurant-image" alt="Not Rendered" src={CDN_URL + restaurant.info.cloudinaryImageId} />
            </div>
            <div className="restaurant-details">
                <h3 className="restaurant-name">{restaurant?.info?.name}</h3>
                <div className="res-info-container">
                    <p className="restaurant-rating">Rating: {restaurant.info.avgRating}</p>
                    <p className="restaurant-delivery-time">Delivery Time: {restaurant.info.sla.deliveryTime}</p>
                    <p className="restaurant-cost-for-two">{restaurant.info.costForTwo}</p>
                    <p className="restaurant-area-name">{restaurant.info.areaName}</p>
                 </div>
            </div>
        </div>
    )
}

export const withAreaLabel = (RestaurantCard) => {
    return (props) => {
        return (
            <div >
                
                <label className="resWithLabel" >{props.restaurant.info.areaName}</label>
                <RestaurantCard  {...props }/>
            </div>
        )
    }
}

export default RestaurantCard;