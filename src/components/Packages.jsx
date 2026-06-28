import React, { useState } from 'react'
import PackagesCard from './PackagesCard';
import PackageDetail from './PackageDetail';
import assets from '../assets/assets';
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import {
  Hotel,
  Coffee,
  Car,
  UserCheck,
  Receipt,
  Bus,
  Wifi,
  Headphones,
} from "lucide-react";

// Reusable Include Objects

const HOTEL = {
  icon: Hotel,
  title: "Hotel Stay",
};

const BREAKFAST = {
  icon: Coffee,
  title: "Daily Breakfast",
};

const PICKUP = {
  icon: Car,
  title: "Airport Pickup",
};

const GUIDE = {
  icon: UserCheck,
  title: "Local Guide",
};

const TAXES = {
  icon: Receipt,
  title: "All Taxes Included",
};

const TRANSPORT = {
  icon: Bus,
  title: "Intercity Transport",
};

const WIFI = {
  icon: Wifi,
  title: "Free WiFi",
};

const SUPPORT = {
  icon: Headphones,
  title: "24/7 Support",
};

export const packages = [
  {
    id: 1,
    title: "Paris, France",
    duration: "7 Days / 6 Nights",
    price: 50000,
    image: assets.paris1,
    description:
      "Experience romance, art, and culture in the City of Light.",
     description2:
    "Discover the timeless beauty of Paris through its iconic landmarks, charming streets, world-famous museums, and vibrant cafés. From the Eiffel Tower and the Louvre to relaxing Seine River cruises and local cultural experiences, this package offers the perfect blend of history, art, food, and unforgettable memories.",  

    includes: [
      HOTEL,
      BREAKFAST,
      PICKUP,
      GUIDE,
      TAXES,
    ],

    itinerary: [
      "Arrival in Paris",
      "Eiffel Tower & City Tour",
      "Louvre Museum & Seine Cruise",
      "Versailles Palace Visit",
      "Montmartre & Local Markets",
      "Shopping & Leisure",
      "Departure",
    ],
  },

  {
    id: 2,
    title: "Dubai, UAE",
    duration: "6 Days / 5 Nights",
    price: 45000,
    image: assets.dubai1,
    description:
      "Discover luxury, skyscrapers, deserts, and world-class attractions.",
    description2:
  "Experience Dubai's extraordinary blend of luxury, innovation, and tradition. Explore iconic skyscrapers, thrilling desert adventures, luxury shopping destinations, and breathtaking waterfront attractions while enjoying world-class hospitality.",

    includes: [
      HOTEL,
      BREAKFAST,
      PICKUP,
      TRANSPORT,
      TAXES,
    ],

    itinerary: [
      "Arrival in Dubai",
      "Burj Khalifa & Dubai Mall",
      "Desert Safari Experience",
      "Dubai Marina Cruise",
      "Palm Jumeirah & Atlantis",
      "Departure",
    ],
  },

  {
    id: 3,
    title: "Bali, Indonesia",
    duration: "7 Days / 6 Nights",
    price: 55000,
    image: assets.bali1,
    description:
      "Relax on tropical beaches and explore Bali's rich culture.",
    description2:
  "Discover Bali's tropical beauty through stunning beaches, lush rice terraces, ancient temples, and vibrant cultural experiences. Perfect for travelers seeking both relaxation and adventure.",

    includes: [
      HOTEL,
      BREAKFAST,
      PICKUP,
      GUIDE,
      WIFI,
    ],

    itinerary: [
      "Arrival in Bali",
      "Uluwatu Temple Tour",
      "Nusa Penida Island Trip",
      "Ubud Rice Terraces",
      "Water Sports Adventure",
      "Beach Relaxation Day",
      "Departure",
    ],
  },

  {
    id: 4,
    title: "Maldives",
    duration: "5 Days / 4 Nights",
    price: 65000,
    image: assets.maldives1,
    description:
      "Enjoy crystal-clear waters and luxurious island resorts.",
      description2:
  "Escape to a paradise of crystal-clear waters, luxury resorts, white-sand beaches, and unforgettable marine adventures. Enjoy the perfect island getaway surrounded by breathtaking scenery.",

    includes: [
      HOTEL,
      BREAKFAST,
      PICKUP,
      WIFI,
      SUPPORT,
    ],

    itinerary: [
      "Arrival & Resort Check-in",
      "Snorkeling Adventure",
      "Island Hopping Tour",
      "Leisure & Water Activities",
      "Departure",
    ],
  },

  {
    id: 5,
    title: "Scotland",
    duration: "7 Days / 6 Nights",
    price: 60000,
    image: assets.scotland1,
    description:
      "Explore castles, mountains, and the stunning Scottish Highlands.",
    description2:
  "Experience Scotland's dramatic landscapes, historic castles, picturesque lochs, and vibrant culture. Explore the Highlands and discover centuries of fascinating history and natural beauty.",

    includes: [
      HOTEL,
      BREAKFAST,
      GUIDE,
      TRANSPORT,
      TAXES,
    ],

    itinerary: [
      "Arrival in Edinburgh",
      "Edinburgh Castle Tour",
      "Highlands Road Trip",
      "Loch Ness Exploration",
      "Isle of Skye Visit",
      "Local Culture & Shopping",
      "Departure",
    ],
  },

  {
    id: 6,
    title: "Switzerland",
    duration: "8 Days / 7 Nights",
    price: 70000,
    image: assets.switz1,
    description:
      "Discover breathtaking alpine landscapes and charming cities.",
    description2:
  "Journey through Switzerland's breathtaking alpine scenery, charming towns, crystal-clear lakes, and world-famous mountain destinations while enjoying unforgettable European experiences.",

    includes: [
      HOTEL,
      BREAKFAST,
      TRANSPORT,
      GUIDE,
      WIFI,
    ],

    itinerary: [
      "Arrival in Zurich",
      "Lucerne City Tour",
      "Mount Titlis Excursion",
      "Interlaken Adventure",
      "Jungfraujoch Visit",
      "Lake Geneva Cruise",
      "Shopping & Leisure",
      "Departure",
    ],
  },

  {
    id: 7,
    title: "Tokyo, Japan",
    duration: "7 Days / 6 Nights",
    price: 75000,
    image: assets.tokyo1,
    description:
      "Experience the perfect blend of tradition and futuristic innovation.",
    description2:
  "Experience Tokyo's fascinating mix of ancient traditions and futuristic innovation. Explore historic temples, bustling shopping districts, modern attractions, and world-renowned cuisine.",

    includes: [
      HOTEL,
      BREAKFAST,
      PICKUP,
      GUIDE,
      WIFI,
    ],

    itinerary: [
      "Arrival in Tokyo",
      "Shibuya & Tokyo Tower",
      "Asakusa & Senso-ji Temple",
      "Mount Fuji Day Trip",
      "Akihabara & Anime District",
      "Shopping in Ginza",
      "Departure",
    ],
  },
];

const Packages = () => {


  return (
 <div id="packages" className=" scroll-mt-15 sm:scroll-mt-9">
    <div className="flex flex-col items-center text-center mt-5 md:mt-10 sm:py-10 lg:py-15 py-5">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold dark:text-white">Our Featured Tour Packages</h1>
            <p className="text-gray-700 dark:text-gray-200 mt-1 text-sm">
             Handpicked experience designed for every kind of traveler.
            </p>
            <p className="text-gray-700  dark:text-gray-200 mt-1 text-sm"> Choose your next adventure.</p>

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
  {packages.map((item) => (
    <SwiperSlide key={item.id}>
      <PackagesCard
        id={item.id}
        image={item.image}
        title={item.title}
        description={item.description}
        duration={item.duration}
        price={item.price}
        description2={item.description2}
        
      />
    </SwiperSlide>
  ))}
</Swiper>
</div>



</div> 
  )
}

export default Packages