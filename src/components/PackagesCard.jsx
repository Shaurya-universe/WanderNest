import React from 'react'
import { MapPin, CalendarDays} from 'lucide-react'
import { Link } from 'react-router-dom'

const PackagesCard = ({id, title ,image, duration, price, description, description2}) => {
  return (
    <div className=" flex-shrink-0  w-full max-w-[340px] sm:max-w-[360px] lg:max-w-[380px] snap-center border border-slate-300 dark:border-blue-900 rounded-xl shadow-lg hover:scale-[1.02] transition-all duration-300 bg-slate-50">
        <img src= {image} alt="" className="h-54 w-full object-cover"/>
        <div className="p-5  bg-slate-50 dark:bg-[#081326]  dark:text-white ">
            <h3 className="text-xl font-bold">
                {title}
            </h3>
            <p  className="text-sm md:text-md text-gray-500 min-h-[50px]">{description}</p>

            <div className="flex  justify-between py-4">
                <div className="flex gap-2 items-center">
                   <CalendarDays size={18}/>
                    <span className="text-gray-500 text-sm">{duration} </span>
                    
                </div>
                <div className="">
                    <p className="font-bold dark:text-white">Rs {price}</p>

                </div>
                
            </div>
             <Link to={`/package/${id}`}>
            
                <button
                 className=" cursor-pointer block mx-auto px-5 bg-primary text-white rounded-lg ">
                    View Details
                </button>
            </Link>
            
        </div>
       
       

    </div>
  )
}

export default PackagesCard