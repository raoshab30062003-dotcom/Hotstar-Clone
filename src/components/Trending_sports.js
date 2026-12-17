import { useRef, useState, useEffect } from "react";
import sports from "./Sport";

export default function Trending_sports() {
  const scrollRef = useRef(null);

  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(false);

  const checkScrollPosition = () => {
    const el = scrollRef.current;
    if (!el) return;

    setIsAtStart(el.scrollLeft === 0);
    setIsAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    checkScrollPosition();
    el.addEventListener("scroll", checkScrollPosition);
    return () => el.removeEventListener("scroll", checkScrollPosition);
  }, []);

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="pl-15 md:pl-10 lg:pl-20 pt-8 bg-[#0f1014] text-white">
      
      <h2 className="text-lg md:text-xl lg:text-[21px] text-gray-200 font-bold mb-4">
        Non-Stop Sports
      </h2>

      <div className="relative">

        {/* LEFT ARROW */}
        {!isAtStart && (
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2
                       h-[220px] md:h-[260px]
                       w-12 md:w-20 lg:w-24
                       bg-gradient-to-r from-black via-black/70 to-transparent
                       flex items-center justify-center
                       z-50"
          >
            <button
              onClick={scrollLeft}
              className="text-white text-2xl md:text-3xl hover:scale-110 transition"
            >
              ❮
            </button>
          </div>
        )}

        {/* RIGHT ARROW */}
        {!isAtEnd && (
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2
                       h-[220px] md:h-[260px]
                       w-12 md:w-20 lg:w-24
                       bg-gradient-to-l from-black via-black/70 to-transparent
                       flex items-center justify-center
                       z-50"
          >
            <button
              onClick={scrollRight}
              className="text-white text-2xl md:text-3xl hover:scale-110 transition"
            >
              ❯
            </button>
          </div>
        )}

        {/* SPORTS ROW */}
        <div
          ref={scrollRef}
          className="flex gap-3 md:gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
        >
          {sports.map((item) => (
            <div
              key={item.id}
              className="relative group
                         min-w-[220px] sm:min-w-[250px] md:min-w-[280px]
                         h-[240px] md:h-[270px]
                         flex items-center justify-center"
            >
              
              {/* DEFAULT CARD */}
              <div className="w-full overflow-hidden shadow-md">
                
                <div className="relative h-[140px] sm:h-[150px] md:h-[160px] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover
                               transition-all duration-500 ease-out rounded-sm
                               group-hover:scale-110"
                  />

                  <div
                    className="absolute bottom-3 left-3
                               w-8 h-8 md:w-10 md:h-10
                               flex items-center justify-center
                               font-semibold text-white text-sm md:text-[16px]"
                  >
                    ▶
                  </div>
                </div>

                <div className="px-3 py-2">
                  <h3 className="text-sm md:text-[17px] font-semibold leading-tight">
                    {item.title}
                  </h3>
                </div>

              </div>

              {/* HOVER POPUP CARD */}
              <div
                className="absolute top-1/2 left-1/2
                           -translate-x-1/2 -translate-y-1/2
                           w-[260px] sm:w-[290px] md:w-[320px]
                           bg-[#1a1c22]
                           rounded-xl
                           shadow-2xl
                           opacity-0 scale-75
                           origin-center
                           group-hover:opacity-100
                           group-hover:scale-100
                           transition-all duration-500 ease-out
                           z-40"
              >
                
                <div className="h-[140px] md:h-[160px] overflow-hidden rounded-t-lg">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-3">
                  <h3 className="text-white font-semibold mb-2 text-sm md:text-base">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}