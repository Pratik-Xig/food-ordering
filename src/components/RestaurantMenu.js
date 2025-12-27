import React from "react";
import { useEffect, useState } from "react";
import menuData from "../utils/menu.json";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";

const RestaurantMenu = () => {
  const [restaurant, setRestaurant] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    const foundRestaurant = menuData.restaurants.find((res) => res.id === id);
    setRestaurant(foundRestaurant);
  };

  if (restaurant === null) {
    return <Shimmer />;
  }

  return (
    <div className="menu">
      <h1>{restaurant.name}</h1>
      <p>{restaurant.cuisines.join(", ")}</p>
      <h3>⭐ {restaurant.avgRating}</h3>
      <h4>Delivery Time: {restaurant.deliveryTime}</h4>
    </div>
  );
};

export default RestaurantMenu;
