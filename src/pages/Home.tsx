// import React, { useState } from "react";
import Banner from "../components/home/Banner";
import TrendingProducts from "../components/home/TrendingProducts";
import Arrivals from "../components/home/Arrivals";
import DealOfTheDay from "../components/home/DealOfTheDay";

import TopCategories from "../components/home/TopCategories";
// import Newsletter from "../components/home/Newsletter";
// import HowItWorks from "../components/home/HowItWorks";
// import DeliveryFeatures from "../components/home/DeliveryFeatures";

// import FAQComponent from '../components/home/FAQComponent';


// import BlockImageSection from "../components/home/Blockimage";
// import ElevatedSection from "../components/home/Elevated";
import Popular from "../components/home/Popular";
import Blazer from "../components/home/Blazer";
import Kurtaset from "../components/home/KurtaSet";
import Casual from "../components/home/Casual";
import TreckPents from "../components/home/TreckPents";
import BannerSection1 from "../components/banner/Banner1";
import BannerSection2 from "../components/banner/Banner2";
import Activeuser from "../components/home/Activeuser";

interface HomeProps {
  addToCart: (product: Product) => void;
  onCartClick: () => void;
}

export default function Home({ addToCart }: HomeProps) {
  // const [loading2, setLoading2] = useState(false);

  // const data = {
  //   name: "Waleed",
  //   amount: 1,
  //   number: "7498608775",
  //   MUID: "MUID" + Date.now(),
  //   transactionId: "T" + Date.now(),
  // };

  // const handlePayment = (e) => {
  //   e.preventDefault();
  //   setLoading2(true);
  //   axios
  //     .then((res) => {
  //       setTimeout(() => {
  //         setLoading2(false);
  //       }, 1500);
  //     })
  //     .catch((error) => {
  //       setLoading2(false);
  //       console.error(error);
  //     });
  // };
  return (
    <>
      <Banner />
      <TrendingProducts addToCart={addToCart} />
      <TreckPents />
      <Arrivals addToCart={addToCart} />
      <BannerSection1 />
      <Popular />
      <DealOfTheDay addToCart={addToCart} />
      <TopCategories />
      <Activeuser />
      {/* <HowItWorks /> */}
      {/* <DeliveryFeatures /> */}
      {/* <FAQComponent /> */}
      {/* <Newsletter /> */}
      <Casual />
      <BannerSection2 />
      <Blazer />
      <Kurtaset />
    </>
  );
}
