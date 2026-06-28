import React from 'react'
import assets from '../assets/assets'
import Overview from './Overview'

const Hero = () => {
  return (
    <div id='hero' className="flex flex-col items-center gap-6 py-2 sm:py-15 px-4 sm:px-12 lg:px-24 xl:px-40  text-center w-full overflow-hidden text-gray-700 dark:text-white">
        <div className="inline-flex items-center gap-2 border border-gray-300 p-1.5 pr-4 rounded-full">
            <img className="w-20" src={assets.group_profile} alt="" />
            <p className="text-xs font-medium">Trusted by 15k+ travelers</p>
        </div>
    
        <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-[73px] font-medium leading-tight max-w-5xl ">
            Explore The <span className="text-primary">World</span> With Confidence
        </h1>
        <p className="text-sm sm:text-lg font-medium text-gray-600 dark:text-white/75 sm:max-w-lg pb-3">Discover breathtaking destinations,curated travel experiences,and unforgatable journeys across the globe.</p>
        
        <div className="relative " >
        <img  className="w-full max-w-10xl max-sm:rounded-2xl rounded-3xl"src={assets.hero} alt="" />
        
       </div>

        

    </div>
  )
}

export default Hero