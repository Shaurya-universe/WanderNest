import React,{useState} from 'react'
import assets from '../assets/assets'
import {ArrowRight, X, Menu} from "lucide-react";
import ThemeBtn from './ThemeBtn';
const Navbar = ({theme,setTheme}) => {

  const [sidebarOpen,setSidebarOpen] =useState(false)

  return (
    <div className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky top-0 z-20 backdrop-blur-xl font-medium  bg-white/50 dark:bg-gray-700/50">
        <img src={theme=='dark' ? assets.logodark : assets.logolight} className="w-32 sm:w-40"/>

        <div className={`text-gray-700 dark:text-white sm:text-sm ${!sidebarOpen ? "max-sm:w-0" : "max-sm:w-60 max-sm:pl-10" } max-sm:overflow-hidden max-sm:fixed top-0 bottom-0 right-0 max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-white/90 dark:max-sm:bg-black/80 max-sm:backdrop-blur-xl max-sm:text-gray-800 dark:max-sm:text-white max-sm:pt-20 flex sm:items-center gap-5 transition-all`}>

          <button className="w-5 absolute right-4 top-4 sm:hidden" onClick={()=> setSidebarOpen(false)}><X size={30} /></button>       

          <a onClick={()=> setSidebarOpen(false)} href="#" className="sm:hover:border-b">Home</a>
          <a onClick={()=> setSidebarOpen(false)} href="#services" className="sm:hover:border-b">Services</a>
          <a onClick={()=> setSidebarOpen(false)} href="#packages" className="sm:hover:border-b">Packages</a>
          <a onClick={()=> setSidebarOpen(false)} href="#contact-us" className="sm:hover:border-b">Contact Us</a>
        </div>

        
        <div className="flex items-center gap-2 sm:gap-4">
          <ThemeBtn theme={theme} setTheme={setTheme}/>

          <button className="w-8 sm:hidden " onClick={()=> setSidebarOpen(true)}> <Menu size={30} className="text-black dark:text-white"/> </button>

           {/*As lucid react icons are components so no need to write them inside the button tag we can directly write anyting inside--- <Menu size={30} className... onClick..../>  */}

          <a href="#packages" className="text-sm max-sm:hidden flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-full cursor-pointer hover:scale-103 transition-all">Book Now<ArrowRight size={14}/> </a>
        </div>
    </div>
  )
}

export default Navbar