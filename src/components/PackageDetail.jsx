import React from 'react'
import { ArrowLeft, CalendarDays, ArrowRight } from 'lucide-react'
import { useParams, useNavigate } from 'react-router-dom'
import { packages } from './packageData';
import { useEffect, useState } from 'react';
import BookingForm from './BookingForm'

const PackageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showBooking,setShowBooking]=useState(false);
  useEffect(() => {
  window.scrollTo(0, 0);
  }, [id]);

  const packageData = packages.find(
    (item) => item.id === Number(id)
);

  return (
   <div
      className=" min-h-screen  bg-white dark:bg-slate-950 py-5 px-5 " >

      <div className="max-w-6xl mx-auto py-5 ">
        <div className="sticky top-0 z-20  backdrop-blur-xl py-2">

        <button
          onClick={() => navigate(-1)}
          className=" flex items-center cursor-pointer gap-2 mb-5 text-primary dark:text-white " >
          <ArrowLeft size={20} />
          Back to Packages
        </button>
        </div>

        <div className="grid md:grid-cols-2 items-center gap-5">
            <div className="w-full h-[400px] overflow-hidden rounded-2xl">
            <img className="w-full h-full object-cover" src={packageData.image} alt="Not found" />
            </div>
            <div className="flex flex-col gap-3 ">
                <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl dark:text-white font-bold text-primary ">{packageData.title}</h1>
                
                <div className="flex items-center gap-2">
                <CalendarDays size={18} className="text-primary" />
                <span className="dark:text-white text-sm">{packageData.duration} </span>
                </div>
                <p className=" sm:text-md text-gray-500">{packageData.description2}</p>
                <div className="flex justify-between items-center bg-gray-200 dark:bg-slate-900 px-5 py-3 sm:px-10 sm:py-5 rounded-lg sm:mt-10">
                    <div className="flex flex-col font-bold  dark:text-white">
                    <h3 className="font-bold sm:text-xl">Total Price</h3>
                    <h1 className="sm:text-2xl">Rs {packageData.price}<span className="text-lg text-gray-400">/person</span></h1>
                    </div> 
                    <div>
                       <button onClick={()=>setShowBooking(true)} className="text-sm flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full cursor-pointer hover:scale-103 transition-all">Book Now<ArrowRight size={14}/> 
                       </button>
        
                    </div>
                </div>
            
            </div>
        </div>
        <div className="mt-5  sm:dark:bg-slate-900 sm:px-4 sm:py-4 rounded-xl  sm:bg-gray-200">

          <h2 className=" text-md sm:text-lg font-bold dark:text-white">
            What's Included
          </h2>

          <div
            className="
            grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 py-5
          "
          >
            {packageData.includes.map(
              (item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className=" bg-gray-200 dark:bg-slate-900 max-sm:rounded-xl sm:border-r dark:sm:border-r-gray-700 last:border-r-0 p-3 text-center " >
                    <Icon
                      size={28}
                      className="mx-auto mb-3 text-primary"
                    />

                    <p className="dark:text-white sm:text-sm">{item.title}</p>
                  </div>
                );
              }
            )}
          </div>

        </div>


        <div className=" mt-5 dark:bg-slate-900 sm:px-4 sm:py-4 rounded-xl  bg-gray-200">

          <h2 className="text-lg font-bold p-3 dark:text-white">
            Itinerary
          </h2>

          <div className="space-y-4 ">

            {packageData.itinerary.map(
              (day, index) => (
                <div
                  key={index}
                  className={` dark:bg-slate-900 dark:text-white rounded-xl  `}>
                  <div className={` ${index!==packageData.itinerary.length-1 ? "border-b dark:border-b-gray-700 " : ""} flex items-center gap-5 sm:gap-10 lg:gap-15 py-5 `}>
                   <div className="w-8 h-7 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-primary">
                   <CalendarDays size={18} className="text-white"/>
                   </div>
                   <div>

                    <h3 className="font-bold">
                     Day {index + 1}
                    </h3>

                    <p className="mt-2 text-sm">
                    {day}
                    </p>
                   </div>
                  </div>
                </div>
              )
            )}

          </div>

        </div>
        </div>
        {
        showBooking &&

       <BookingForm
       packageData={packageData}
       onClose={()=>setShowBooking(false)}/>
       }

   </div>
      
    
  )
}

export default PackageDetail