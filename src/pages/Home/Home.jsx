import React from "react";
import Slider from "../Slider/Slider";
import FeaturedProducts from "./FeaturedProducts";
import CouponSlider from "../Slider/CouponSlider";
import TrendingProducts from "./TrendingProducts";
// import CouponSlider from "../Slider/CouponSlider";

const Home = () => {
  return (
    <div>
      <FeaturedProducts></FeaturedProducts>
      <Slider></Slider>
      < TrendingProducts></TrendingProducts>
      <CouponSlider></CouponSlider>
    </div>
  );
};

export default Home;
