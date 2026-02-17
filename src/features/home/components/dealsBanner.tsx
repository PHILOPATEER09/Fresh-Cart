import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faFire, faStar } from "@fortawesome/free-solid-svg-icons";

export default function PromoBanners() {
  return (
    <section className="py-8">
      <div className="container-fluid mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/*================= Left Card ================== */}


          <div className="relative overflow-hidden bg-emerald-500 rounded-2xl p-8 md:p-12 shadow-lg group">
            {/* Background Decoration Circles (Optional visual flair to match image) */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 pointer-events-none transition-transform group-hover:scale-110"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full -ml-10 -mb-10 pointer-events-none transition-transform group-hover:scale-110"></div>

            <div className="relative z-10 text-white">
              
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium mb-4">
                <FontAwesomeIcon icon={faFire} className="text-orange-300" />
                <span>Deal of the Day</span>
              </div>

             
              <h3 className="text-3xl md:text-4xl font-bold mb-2">
                Fresh Organic Fruits
              </h3>
              <p className="text-emerald-50 mb-6 max-w-sm">
                Get up to 40% off on selected organic fruits
              </p>

              <div className="flex items-center gap-4 mb-8">
                <span className="text-3xl font-bold">40% OFF</span>
                <div className="text-sm opacity-90">
                  Use code: <span className="font-bold">ORGANIC40</span>
                </div>
              </div>

             
              <Link
                href="/products?category=fruits"
                className="inline-flex items-center gap-2 bg-white text-emerald-600 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-md">
                Shop Now
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>

          {/*====================== Right Card ====================*/}

          <div className="relative overflow-hidden bg-linear-to-r from-orange-400 to-rose-500 rounded-2xl p-8 md:p-12 shadow-lg group">
            
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-16 -mt-16 pointer-events-none transition-transform group-hover:scale-110"></div>
            
            <div className="relative z-10 text-white">
              
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium mb-4">
                <FontAwesomeIcon icon={faStar} className="text-yellow-300" />
                <span>New Arrivals</span>
              </div>

             
              <h3 className="text-3xl md:text-4xl font-bold mb-2">
                Exotic Vegetables
              </h3>
              <p className="text-white/90 mb-6 max-w-sm">
                Discover our latest collection of premium vegetables
              </p>

              <div className="flex items-center gap-4 mb-8">
                <span className="text-3xl font-bold">25% OFF</span>
                <div className="text-sm opacity-90">
                  Use code: <span className="font-bold">FRESH25</span>
                </div>
              </div>

             
              <Link
                href="/products?sort=newest"
                className="inline-flex items-center gap-2 bg-white text-orange-500 px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-md">
                Explore Now
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}