import React from 'react'
import assets from '../assets/assets'
import DestinationCard from './DestinationCard';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";


 const destinations = [
  {
    id: 5,
    name: "Paris, France",
    label: "Romantic streets and iconic landmarks.",
    image: assets.paris1
  },
   {
    id: 6,
    name: "Scotland",
    label: "Highland Adventure into the fanatacy world.",
    image: assets.scottland,
  },
  {
    id: 1,
    name: "Bali, Indonesia",
    label: "Tropical beaches and luxury resort.",
    image: assets.bali
  },
  {
    id: 2,
    name: "Maldives",
    label: "Wonderful beaches and luxury resorts",
    image: assets.Maldives
  },
  {
    id: 3,
    name: "Swiss Alps, Switzerland",
    label: "Snow-covered mountains and adventure sports.",
    image: assets.sweitzerland
  },
  {
    id: 4,
    name: "Dubai, UAE",
    label: "Luxury shopping and modern architecture.",
    image: assets.dubai
  },

 
  {
    id: 7,
    name: "Tokyo, Japan",
    label: "Perfect blend of tradition and futuristic innovation.",
    image: assets.tokyo1,
  }

];

const Destination = () => {

  return (
    <div className="">
        <div className="flex flex-col items-center text-center mt-6 md:mt-10 sm:py-10 lg:py-13 py-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold dark:text-white">Popular Destinations</h1>
            <p className="text-gray-500 mt-1 max-w-lg">
             Discover the world's most loved travel spots.
            </p>

        </div>


    <div  className=" px-[64px]  md:px-15 lg:px-10 ">
    <Swiper

    modules={[Navigation, Pagination]}
    navigation
    pagination={{ clickable: true }}
    spaceBetween={24}
    loop={true}
    breakpoints={{
    0: { slidesPerView: 1 } ,
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  }}
>
  {destinations.map((item) => (
    <SwiperSlide key={item.id}>
      <DestinationCard
        image={item.image}
        name={item.name}
        label={item.label}
      />
    </SwiperSlide>
  ))}
</Swiper>
    </div>
    </div>
  )
}

export default Destination