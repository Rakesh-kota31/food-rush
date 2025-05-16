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

export default RestaurantCard;