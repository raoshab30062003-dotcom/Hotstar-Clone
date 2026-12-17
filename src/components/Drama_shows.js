import { useRef, useState, useEffect } from "react";
import Dramas from "./Dramas";

export default function Drama_shows() {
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
    <div className="pl-15 md:pl-10 lg:pl-20 bg-[#0f1014] pt-8">

      <h2 className="text-lg md:text-xl lg:text-[21px] text-gray-200 font-bold">
        BingeWorthy Drama Shows
      </h2>

      <div className="relative">

        {/* LEFT ARROW */}
        {!isAtStart && (
          <div
            className="absolute left-0 top-1/2 -translate-y-1/2
                       h-[260px] md:h-[280px]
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
                       h-[260px] md:h-[280px]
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

        {/* DRAMA ROW */}
        <div
          ref={scrollRef}
          className="flex gap-3 md:gap-4 overflow-x-auto scrollbar-hide scroll-smooth"
        >
          {Dramas.map((movie) => (
            <div
              key={movie.id}
              className="relative group
                         min-w-[140px] sm:min-w-[160px] md:min-w-[190px]
                         h-[300px] md:h-[350px]
                         flex items-center justify-center"
            >

              {/* POSTER */}
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-[140px] sm:w-[160px] md:w-[190px]
                           h-[220px] sm:h-[240px] md:h-[280px]
                           object-cover rounded-sm
                           transition-all duration-500 ease-out
                           group-hover:scale-110"
              />

              {/* HOVER CARD */}
              <div
                className="absolute top-1/2 left-1/2
                           -translate-x-1/2 -translate-y-1/2
                           w-[220px] sm:w-[240px] md:w-[270px]
                           bg-[#1a1d24]
                           rounded-xl
                           shadow-2xl
                           opacity-0 scale-75
                           origin-center
                           group-hover:opacity-100
                           group-hover:scale-100
                           transition-all duration-500 ease-out
                           z-40"
              >

                {/* IMAGE */}
                <div className="h-[140px] md:h-[160px] overflow-hidden rounded-t-lg">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-3 md:p-4 pb-4">

                  <div className="flex items-center gap-2 md:gap-3 mb-3">
                    <button className="flex-1 bg-white text-black py-2 rounded-lg font-semibold text-xs md:text-sm hover:bg-gray-200 transition">
                      ▶ Watch Now
                    </button>

                    <button className="bg-gray-700 text-white px-3 md:px-4 py-2 rounded-lg text-lg hover:bg-gray-600 transition">
                      +
                    </button>
                  </div>

                  <p className="text-gray-300 text-xs md:text-sm mb-3">
                    {movie.year} • ⭐ {movie.rating}
                  </p>

                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed line-clamp-3">
                    {movie.description}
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