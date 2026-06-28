import React from 'react'
import FeatureCard from './FeatureCard'
import {Map,BadgeDollarSign,ShieldCheck, Headphones, Hotel, Plane, Users, Compass,} from "lucide-react";

const features=[
    {
        icon:Map,
        title: "Personalized Itineraries",
        label: "Custom travel plansdesigned around your preference and budget.",
        color: "bg-blue-500",
    },
    {
        
        icon:BadgeDollarSign,
        title: "BestPrice Guarantee",
        label: "We ensure you get the best deals without compromising on quality.",
        color: "bg-green-500",
    },
     {
        icon:ShieldCheck,
        title: "Safe And Secure Travel",
        label: "Your safety is our priority with trusted partners and secure bookings.",
        color: "bg-purple-500",
    },
     {
        icon:Headphones,
        title: "24/7 Support",
        label: "Our travel experts are available round-the -clock to assist you anytime",
        color: "bg-orange-500",
    },
     {
        icon:Hotel,
        title: "Premium Stays",
        label: "Handpicked hotels and resorts for a comfotable stay.",
        color: "bg-red-400",
    },
     {
        icon:Plane,
        title: "Hassle-Free Booking",
        label: "Easy Reservation with instant confirmation and full support.",
        color: "bg-blue-400",
    },
     {
        icon:Compass,
        title: "Expert Travel Guides",
        label: "Local experts to guied you to the best experiences.",
        color: "bg-yellow-400",
    },
     {
        icon:Users,
        title: "98% Happy Travelers",
        label: "Thousands of travelers love our services and keep coming back",
        color: "bg-blue-400",
    },
    
    
]

const Feature = () => {
  return (
    <div>
        <div className="flex flex-col items-center text-center mt-5 md:mt-10 sm:py-10 lg:py-15 py-5">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl dark:text-amber-50 ">Why Travellers Love Us</h1>
            <p className="text-sm mt-1 text-gray-400">We go the extra mile to make your journey unforgettable.</p>
        </div>
        <div className=" grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 px-5 sm:px-10">
            {features.map((item,index)=>
            (
                <FeatureCard
                key={index}
                icon={item.icon}
                title={item.title}
                label={item.label}
                color={item.color}
                />

            )) }
        </div>
    </div>
  )
}

export default Feature