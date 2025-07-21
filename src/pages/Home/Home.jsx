import React from "react";
import Slider from "../Slider/Slider";
import FeaturedProducts from "./FeaturedProducts";
import CouponSlider from "../Slider/CouponSlider";
import TrendingProducts from "./TrendingProducts";
import LatestProducts from "../../component/LatestProducts/LatestProducts";
import CommunityStats from "../../component/CommunityStats/CommunityStats";

const Home = () => {
  return (
    <div>
      <Slider></Slider>
      <FeaturedProducts></FeaturedProducts>

      <TrendingProducts></TrendingProducts>
      <CouponSlider></CouponSlider>
      <CommunityStats></CommunityStats>
      <LatestProducts></LatestProducts>
    </div>
  );
};

export default Home;
