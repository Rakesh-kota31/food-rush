import { CDN_URL } from "../utils/constants";

const RestaurantCard = (props) => {
    const {name, deliveryTime, ratings, image} = props;
    return (
        <div className="restaurant-card">
            <img className="restaurant-image" alt="Not Rendered" src={CDN_URL+image} />
            <h4>{name}</h4>
            <h5 >Rating: {ratings}</h5>
            <h5 >Delivery Time: {deliveryTime}</h5>
        </div>
    )
}

export default RestaurantCard;