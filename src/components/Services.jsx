import React from 'react'
import {Plane,Hotel,MapPin,Headset} from 'lucide-react'
import ServiceCard from './ServiceCard'
import Servicetitle from './Servicetitle'
import assets from '../assets/assets'

const servicesData= [
    {
        title: 'Holiday Packages',
        label:'Handpicked holiday packages for family, couples, and solo travelers.',
        icon: Plane,

    },
    {
         title: 'Hotel Bookings',
        label:'Comfortable stays at the best hotels worldwide at exclusive prices.',
        icon: Hotel,
    },
    {
         title: 'Custom Itineraies',
        label:'Personalized travel plans tailored to your preferences and budget.',
        icon: MapPin,

    },
    {
         title: '24/7 Travel Support',
        label:'We are here for you 24/7 to assist with any travel needs.',
        icon: Headset ,
    }
]

const Services = () => {

return (
  <div id="services" className=" relative flex flex-col items-center text-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-24 pt-15 sm:pt-30  text-gray-700 dark:text-white ">
    <img src={assets.bgImage2} alt=""  className="absolute top-0 left-1/2 -translate-x-1/2 z-0 opacity-90 dark:hidden"/>

    <Servicetitle title='How can we help?' desc='From dream destinations to perfect experiences, we craft travel solutions that make every journey unforgettable.'/>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 px-6 sm:px-12 py-8">
        {servicesData.map((data,index) => (
            <ServiceCard
            key={index}
            icon={data.icon}
            title={data.title}
            label={data.label}
            
            />
        ))}
        
      </div>
 </div>
            
      
  )
}

export default Services