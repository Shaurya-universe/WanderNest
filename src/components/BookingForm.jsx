import { useEffect } from "react";
import { X } from "lucide-react";
import toast from "react-hot-toast";

const BookingForm = ({ packageData, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);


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
      console.log("success")
      toast.success("Thank You for contacting us! We will respond as soon as possible!")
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
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center px-4">
      <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-xl w-full md:w-[70%] lg:w-[50%] max-h-[90vh] overflow-y-auto p-8">

        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 dark:text-red-500 cursor-pointer hover:text-red-600 transition"
        >
          <X size={24} />
        </button>

        
        <h2 className="text-3xl font-bold text-center text-primary">
          Book Your Trip
        </h2>

        <p className="text-center text-gray-500 dark:text-gray-400 mt-2 mb-8">
          Fill in your details and we'll get in touch with you shortly.
        </p>

        <form onSubmit={onSubmit} className="space-y-5">

          
          <div>
            <label className="block mb-2 font-medium dark:text-white">
              Name
            </label>

            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              className="w-full dark:text-white border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary" required
            />
          </div>

         
          <div>
            <label className="block dark:text-white mb-2 font-medium">
              Email
            </label>

            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              className="w-full   dark:text-white border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary" required
            />
          </div>

          <div>
            <label className="block dark:text-white  mb-2 font-medium">
              Destination
            </label>

            <input
              name="destination"
              type="text"
              value={packageData.title}
              readOnly
              className="w-full dark:text-white dark:bg-slate-900 border rounded-lg p-3 bg-gray-100  cursor-not-allowed" required
            />
          </div>

          
          <div>
            <label className="block dark:text-white  mb-2 font-medium">
              Number of Travellers
            </label>

            <input
              name="people"
              type="number"
              min="1"
              placeholder="Enter number of travellers"
              className="w-full dark:text-white border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary" required
            />
          </div>

        
          <div>
            <label className="block dark:text-white  mb-2 font-medium">
              Message
            </label>

            <textarea
              name="message"
              rows="4"
              placeholder="Any special requests..."
              className="w-full  dark:text-white border rounded-lg p-3 resize-none outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          
          <div className="flex justify-end gap-4 pt-2">

            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-lg border dark:text-white hover:bg-gray-100 dark:hover:bg-slate-800 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
               
              className="px-6 py-3 rounded-lg bg-primary text-white hover:opacity-90 transition"
            >
              Book Now
            </button>

          </div>

        </form>

      </div>
    </div>
  );
};

export default BookingForm;