import React from 'react'

const OverCard = ({icon:Icon,value,label,color}) => {
  return (
    <div className="flex items-center gap-2 sm:gap-4 bg-slate-50 dark:bg-[#081326] backdrop-blur-md border border-slate-300 dark:border-blue-900 rounded-xl shadow-md hover:shadow-lg transition px-6 py-4 ">

        <div className={`w-8 h-7 sm:w-12 sm:h-12 rounded-full bg-gray-200 dark:bg-slate-800  flex items-center justify-center`}>
            <Icon className={`w-5 h-5 sm:w-6 sm:h-6  ${color} `}/>
        </div>

        <div>
            <h2 className={`sm:text-2xl text-xl font-bold ${color}`}>
                {value}
            </h2>
            <p className="sm:text-sm text-[11px] whitespace-nowrap text-gray-900 dark:text-gray-400 ">
                {label}
            </p>
        </div>

    </div>
  )
}

export default OverCard