import React, {useState} from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Overview from './components/Overview'
import Services from './components/Services'
import Destination from './components/Destination'
import Packages from './components/Packages'
import Feature from './components/Feature'
import ContactUs from './components/ContactUs'
import PackageDetail from './components/PackageDetail'
import Footer from './components/Footer'
import {Toaster} from 'react-hot-toast'

const App = () => {
  const [theme,setTheme] = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light' )
  return (
  <div className="bg-white dark:bg-black relative">

  <Toaster/>
  <Navbar theme={theme} setTheme={setTheme}/>
  <Hero/>
   <Overview/>
    <Destination/>
   <Services/>
   <Packages/>
   <Feature/>
   <ContactUs/>
   <Footer theme={theme}/>
  </div>
   
  )
}

export default App