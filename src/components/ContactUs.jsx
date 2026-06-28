import React from 'react'
import Servicetitle from './Servicetitle'
import { UserRound,Mail, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const ContactUs = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "f590f39c-238e-4732-a1c0-683d8a7dd088");

    try {
      const loadingTost= toast.loading("Submitting....")
       const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    toast.dismiss(loadingTost)
    if(data.success){
      toast.success("Thank You for contacting us! We would response as soon as possible>")
      event.target.reset();

    }
  
    else{
      toast.error(data.message)
    }
  }
     catch (error) {
        toast.dismiss(loadingToast)
       toast.error(error.message)
    }

  };


  return (
    <div id="contact-us" className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 pt-30 text-gray-700 dark:text-white">
      <div className="text-center">
        <Servicetitle  title="Reach Out To Us"desc="Reach out to us for travel recommendations, bookings, and support."/>
      </div>

        <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full">
          <div>
            <p className="mb-2 text-sm font-medium">Your Name</p>
            <div className="flex items-center pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
              <UserRound/>
              <input name="name" type="text" placeholder='Enter your name' className="w-full p-3 text-sm outline-none" required />
            </div>
          </div>
           <div>
            <p className="mb-2 text-sm font-medium">Email id</p>
            <div className="flex items-center pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
              <Mail/>
              <input name="email" type="email" placeholder='Enter your email' className="w-full p-3 text-sm outline-none" required/>
            </div>
          </div>
          <div className="sm:col-span-2">
            <p className="mb-2 text-sm font-medium">Message</p>
            <textarea name="message" rows={8} placeholder="Enter your message" className="w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600"/>

          </div>

          <button type="submit" className="w-max flex gap-2 bg-primary text-white text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-103 transition-all">
            Submit <ArrowRight size={20}/>
          </button>

        </form>
    </div>
  )
}

export default ContactUs