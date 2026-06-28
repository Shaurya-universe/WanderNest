import React from 'react'

const ServiceCard = ({title,label,icon: Icon}) => {
  return (
    <div className="flex items-center gap-4 sm:gap-7 bg-slate-50 dark:bg-[#081326] backdrop-blur-md border border-slate-300 dark:border-blue-900 rounded-xl shadow-md  hover:scale-[1.04] transition-all duration-300  px-5 sm:px-10 py-4 ">

        <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-gray-300 dark:bg-slate-800  flex items-center justify-center shrink-0">
            <Icon className="w-6 h-6 dark:text-white" />
        </div>
        <div className="flex flex-col items-center text-center">
            <h2 className="text-xl sm:text-xl font-bold dark:text-gray-50 py-2">
                {title}

            </h2>
            <p className="text-xs sm:text-sm dark:text-white leading-relaxed ">
                {label}

            </p>
        </div>

    </div>
  )
}

export default ServiceCard