import { CDN_URL } from "../utils/constants";

const RestaurantCard = ({ resData }) => {
  const {
    name,
    avgRating,
    cuisines,
    sla: { deliveryTime },
  } = resData;

  return (
    <div className="restaurant-card">
      <img
        alt="res-logo"
        className="restaurant-image"
        src={CDN_URL + resData?.cloudinaryImageId}
      />
      <h3>{name}</h3>
      <h4>{avgRating}</h4>
      <h4>{cuisines.join(", ")}</h4>
      <h4>{deliveryTime} minutes</h4>
    </div>
  );
};

export default RestaurantCard;
