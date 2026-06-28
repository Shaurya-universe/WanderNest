import React from 'react'
import {Users, Globe, Briefcase,Heart} from "lucide-react";
import OverCard from './OverCard';


const dataarr=[
        {
            icon:Users,
            value:"15000+",
            label:"Happy Travelers",
            color:"text-yellow-500 dark:text-yellow-400",
            bgicon:"bg-yellow-400",

        },

         {
            icon:Globe,
            value:"50+",
            label:"Destinations",
            color:"text-green-400",
             bgicon:"bg-green-400",


        },

         {
            icon:Briefcase,
            value:"200+",
            label:"Tour Packages",
            color:"text-purple-400",
            bgicon:"text-purple-400",

        },

         {
            icon:Heart,
            value:"98%",
            label:"Positive Reviews",
            color:"text-pink-400",
            bgicon:"text-pink-400",

        },
    ]

    const Overview = () => {
    
      return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 px-6 sm:px-12 mt-4">
        {dataarr.map((data,index) => (
            <OverCard
            key={index}
            icon={data.icon}
            value={data.value}
            label={data.label}
            color={data.color}
            bgicon={data.bgicon}
            />
        ))}
        
      </div>
    )
  }

export default Overview