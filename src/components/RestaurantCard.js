import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {
    const {name, deliveryTime, ratings, image} = props;
    return (
        <div className="restaurant-card">
            <img className="restaurant-image" alt="Not Rendered" src={CDN_URL+image} />
            <h4 className="restaurant-name">{name}</h4>
            <h5 className="restaurant-rating">Rating: {ratings}</h5>
            <h5 className="restaurant-delivery-time">Delivery Time: {deliveryTime}</h5>
        </div>
    )
}

export default RestaurantCard;