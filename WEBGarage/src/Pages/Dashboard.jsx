import React, { useState, useEffect } from "react";
import MasterNavbar from "../Components/MasterNavbar/MasterNavbar";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import "../Components/CssCNF/styles.css";
import img1 from "../Components/Images/img1.svg";
import img2 from "../Components/Images/img2.svg";
import img3 from "../Components/Images/img3.svg";

const Dashboard = () => {
  const [AnnouncementData, setAnnouncementData] = useState([]);
  const [productList, setProductList] = useState([]);

  // Dummy fetch simulation
  useEffect(() => {
    setAnnouncementData([{ COMPANYINFORMATION: "" }]);
  }, []);

  return (
    <div>
      <MasterNavbar />
      <main className="flex flex-col-reverse lg:flex lg:flex-row items-center justify-between lg:px-[70px] lg:h-[80vh]">
        {/* LEFT SECTION */}
        <section className="flex flex-col gap-[25px] lg:w-[50%]">
          <h1 className="font-bold text-2xl text-center lg:text-[50px]">
            TecH23 Loyalty!
          </h1>

          {/* Brand Loyalty Description */}
          <p className="text-md lg:text-lg px-4 text-gray-700 text-center">
            Rewarding you for every purchase. Join our loyalty program and start
            earning points, unlocking perks, and enjoying exclusive offers.
            Because loyalty deserves recognition.
          </p>

          <p className="font-bold text-2xl text-center ">
            Welcome to Tech23 Loyalty Program!
          </p>

          {/* Scrolling Slogans */}
          <div className="overflow-hidden whitespace-nowrap mt-4 py-2 bg-blue-100 rounded-lg">
            <div className="animate-marquee text-2xl lg:text-3xl font-bold text-blue-700 flex gap-16 px-4">
              <span>🎁 Earn Rewards</span>
              <span>💎 Stay Loyal</span>
              <span>🔥 Exclusive Deals</span>
              <span>🏆 VIP Access</span>
              <span>🌟 Member Benefits</span>
            </div>
          </div>
        </section>

        {/* RIGHT SECTION - Product Swiper */}
        <div className="lg:w-[50%] w-[95%]">
          <div className="px-[10px] my-[10px] w-full uppercase">
            <Swiper
              spaceBetween={30}
              centeredSlides={false}
              autoplay={{
                delay: 3000,
                disableOnInteraction: false,
              }}
              pagination={{ clickable: false }}
              navigation={false}
              modules={[Autoplay, Navigation]}
              breakpoints={{
                640: { slidesPerView: 1 },
                1024: { slidesPerView: 1 },
              }}
            >
              {(productList?.length
                ? productList
                : [
                    { PRODUCTIMAGE: img1 },
                    { PRODUCTIMAGE: img2 },
                    { PRODUCTIMAGE: img3 },
                  ]
              ).map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="bg-white rounded-lg overflow-hidden shadow-lg cursor-pointer flex justify-center items-center flex-col">
                    <img
                      className="w-auto h-[400px] object-contain"
                      src={item.PRODUCTIMAGE}
                      alt={`Product ${index + 1}`}
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </main>

      {/* Marquee Animation Styles */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
          .animate-marquee {
            display: inline-block;
            min-width: 100%;
            animation: marquee 20s linear infinite;
          }
        `}
      </style>
    </div>
  );
};

export default Dashboard;
