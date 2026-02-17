'use client'

import {
  faApple,
  faGooglePlay,
} from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faStar,
  faLeaf,
  faTruck,
  faTag,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function NewsletterAppPromo() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        

        <div className="bg-[#D9F2E7] rounded-[2.5rem] p-6 md:p-12 lg:pr-16 flex flex-col lg:flex-row items-center gap-10 lg:gap-20 relative overflow-hidden">
          
          

          <div className="w-full lg:w-1/2 z-10">
            

            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200/50">
                <FontAwesomeIcon icon={faEnvelope} className="text-xl" />
              </div>
              <div>
                <h4 className="font-bold text-emerald-600 text-sm uppercase tracking-wider">
                  Newsletter
                </h4>
                <p className="text-gray-500 text-xs font-medium">50,000+ subscribers</p>
              </div>
            </div>

            

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Get the Freshest Updates <br/>
              <span className="text-emerald-500">Delivered Free</span>
            </h2>
            
            <p className="text-gray-500 text-lg mb-8 max-w-md">
              Weekly recipes, seasonal offers & exclusive member perks delivered straight to your inbox.
            </p>

           

            <div className="flex flex-wrap gap-3 mb-10">
              {[
                { icon: faLeaf, text: "Fresh Picks Weekly" },
                { icon: faTruck, text: "Free Delivery Codes" },
                { icon: faTag, text: "Members-Only Deals" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white px-4 py-2.5 rounded-full shadow-sm flex items-center gap-2 text-sm font-semibold text-gray-700 hover:shadow-md transition-shadow cursor-default"
                >
                  <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-xs">
                    <FontAwesomeIcon icon={item.icon} />
                  </div>
                  {item.text}
                </div>
              ))}
            </div>

          

            <form onSubmit={(e) => e.preventDefault()} className="relative w-full max-w-lg">
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full h-16 pl-8 pr-40 rounded-full bg-white border-0 shadow-lg focus:ring-2 focus:ring-emerald-500 text-gray-700 text-lg placeholder-gray-400 outline-none"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 rounded-full font-bold transition-all shadow-md hover:shadow-lg flex items-center gap-2">
                Subscribe
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </form>
            
            <p className="mt-5 text-xs text-gray-400 font-medium ml-4">
              <span className="text-orange-400 mr-1">✨
                </span>
                 Unsubscribe anytime. No spam, ever.
            </p>
          </div>

          
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end z-10">
            <div className="bg-[#0B1D26] w-full max-w-md rounded-xl p-8 md:p-10 text-white shadow-2xl relative overflow-hidden isolate">
               
              
              
               <div className="absolute top-[-50%] right-[-50%] w-full h-full bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none"></div>
               <div className="absolute bottom-[-50%] left-[-50%] w-full h-full bg-blue-500/20 rounded-full blur-[100px] pointer-events-none"></div>

             
             
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold mb-8 text-emerald-400 border border-white/10 shadow-inner">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                MOBILE APP
              </div>

              <h3 className="text-3xl font-bold mb-3 leading-tight">
                Shop Faster on <br/> Our App
              </h3>
              <p className="text-gray-400 mb-8 text-base">
                Get app-exclusive deals, real-time tracking & 15% off your first app order.
              </p>

              
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                
                
                <Link
                  href="#"
                  className="flex-1 flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl px-4 py-3 transition-all hover:scale-[1.02] active:scale-95 group"
                >
                  <FontAwesomeIcon icon={faApple} className="text-3xl" />
                  <div className="text-left">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
                      Download on
                    </div>
                    <div className="text-sm font-bold -mt-0.5 font-sans">
                      App Store
                    </div>
                  </div>
                </Link>

               
               
                <Link
                  href="#"
                  className="flex-1 flex items-center gap-3 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl px-4 py-3 transition-all hover:scale-[1.02] active:scale-95 group"
                >
                  <FontAwesomeIcon icon={faGooglePlay} className="text-2xl ml-1" />
                  <div className="text-left ml-1">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">
                      Get it on
                    </div>
                    <div className="text-sm font-bold -mt-0.5 font-sans">
                      Google Play
                    </div>
                  </div>
                </Link>
              </div>

             
             
              <div className="pt-6 border-t border-white/10 flex items-center gap-3">
                <div className="flex text-yellow-400 text-xs gap-0.5">
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                </div>
                <div className="h-4  bg-white/20"></div>
                <span className="text-gray-400 text-xs font-medium">
                  4.9 Rating • 100K+ Downloads
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}