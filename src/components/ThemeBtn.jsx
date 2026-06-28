import React, { useEffect } from 'react'
import {Moon,Sun} from "lucide-react"
const ThemeBtn = ({theme,setTheme}) => {
    useEffect(()=>{
        const prefersDarkMode=window.matchMedia('(prefers-color-scheme:dark)').matches;
        setTheme(theme || (prefersDarkMode ? 'dark' : 'light'))
    },[])

    {/* This useEffect is to check if devise prefered mode is dark and we just opened the webpage and currently did not set any theme then the website will render in dark mode only.
        As the dependency array is empty therefore it will render at beginning.
        prefersDarkMode returns true or false if the current device mode is dark or not*/}
    
    useEffect(()=>{
        if(theme==='dark'){
            document.documentElement.classList.add('dark')
        }else{
             document.documentElement.classList.remove('dark')
        }
         localStorage.setItem('theme',theme)

    },[theme])

   
  return (
    <button
  className="size-8.5 p-1.5 border border-gray-500 rounded-full cursor-pointer flex items-center justify-center"
  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
>
  {theme === "dark"
    ? <Sun size={24} className="text-white" />
    : <Moon size={24} />
  }
</button>
  )
}

export default ThemeBtn