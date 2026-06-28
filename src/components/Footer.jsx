import {
  MapPin,
  Mail,
  Phone,
  Send,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

import assets from "../assets/assets";

const Footer = ({theme}) => {
  return (
    <footer className="dark:bg-[#081326] bg-gray-200 mt-15">

      <div className="max-w-7xl mx-auto px-6 py-8">

        <div className="grid lg:grid-cols-2 gap-10">

          <div>

            <img
              src={theme=='dark' ? assets.logodark : assets.logolight}
              alt=""
              className="h-15"
            />

            <p className="mt-6 text-gray-700 dark:text-gray-300 leading-7 max-w-md">
              Explore the world's most beautiful destinations with
              WanderNest. We create memorable travel experiences that
              make every journey unforgettable.
            </p>

            <div className="flex flex-wrap gap-8 mt-8 dark:text-gray-300 text-gray-800">

              <a href="#home" className="hover:text-primary">
                Home
              </a>
               <a href="#services" className="hover:text-primary">
                Services
              </a>

             
              <a href="#packages" className="hover:text-primary">
                Packages
              </a>

              <a href="#contact-us" className="hover:text-primary">
                Contact Us
              </a>

            </div>

          </div>


          <div>

            <h2 className="text-2xl font-semibold dark:text-white">
              Subscribe to our newsletter
            </h2>

            <p className="text-gray-500 mt-3">
              Receive exclusive travel offers, destination updates,
              and seasonal discounts directly in your inbox.
            </p>

            <div className="flex mt-8">

              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent border border-gray-600 rounded-l-lg px-4 py-3 outline-none"
              />

              <button className="bg-primary text-white px-6 rounded-r-lg flex items-center gap-2 hover:opacity-90 transition">

                Subscribe

                <Send size={18} />

              </button>

            </div>

          </div>

        </div>

        <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-6">

          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} WanderNest. All Rights Reserved.
          </p>

          <div className="flex gap-5 text-xl">

            <a href="#">
              <FaFacebookF className="hover:text-primary transition dark:text-white" />
            </a>

            <a href="#">
              <FaInstagram className="hover:text-primary transition dark:text-white" />
            </a>

            <a href="#">
              <FaXTwitter className="hover:text-primary transition dark:text-white" />
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;