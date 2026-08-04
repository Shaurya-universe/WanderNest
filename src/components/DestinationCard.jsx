import React from 'react'

const DestinationCard = ({name,label,image}) => {
  return (
    <div className=" flex-shrink-0 w-full max-w-[340px] sm:max-w-[360px] lg:max-w-[380px] snap-center border border-slate-300 dark:border-blue-900 rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition-all duration-300 bg-white">
        <img src= {image} alt="" className="h-54 w-full object-cover"/>
        <div className="p-5  bg-slate-50 dark:bg-[#081326]  dark:text-white ">
            <h3 className="text-xl font-bold">
                {name}
            </h3>
            <p className="text-gray-500 mt-2 text-sm min-h-[48px]">
                {label}
            </p>
        </div>
       
       
    </div>
  )
}

export default DestinationCard