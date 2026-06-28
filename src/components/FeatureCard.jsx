import React from 'react'

const FeatureCard = ({icon:Icon,title,label,color}) => {
  return (
    <div className="flex items-center gap-2 md:gap-4  bg-slate-50 dark:bg-[#081326] backdrop-blur-md border border-slate-300 dark:border-blue-900 rounded-xl shadow-md hover:shadow-lg transition px-6 py-4 ">

        <div className={`w-8 h-8 sm:w-11 sm:h-11 rounded-full ${color} flex items-center justify-center shrink-0`}>
            <Icon className={` w-5 h-5 sm:w-6 sm:h-6 lg:w-8 lg:h-8 rounded-full text-white ${color}`}/>
        </div>
        <div className="flex flex-col dark:text-white text-center">
            <h2 className="text-md font-medium">{title}</h2>
            <p className=" max-sm:hidden text-xs text-gray-400">{label}</p>
        </div>


    </div>
  )
}

export default FeatureCard