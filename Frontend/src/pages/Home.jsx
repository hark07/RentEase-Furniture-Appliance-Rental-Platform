import React from "react";
import MainBanner from "../components/MainBanner";
import Categories from "../components/Categories";
import Product from "../components/Product";
import RecentOffer from "../components/RecentOffer";
import RecentPlaceSels from "../components/RecentPlaceSels";

const Home = () => {
  return (
    <>
      <MainBanner />
      <Categories />
      <Product />
      <RecentOffer />
      <RecentPlaceSels />
    </>
  );
};

export default Home;
