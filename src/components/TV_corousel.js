import { useState, useEffect } from "react";

const slides = [
{
  title: "Aarya",
  tag: "Hotstar Special",
  year: "2020",
  certificate: "A",
  seasons: "3 Seasons",
  language: "Hindi",
  description: "A woman joins the mafia world to protect her family after her husband’s murder.",
  genres: ["Crime", "Drama", "Thriller"],
  image: "https://image.tmdb.org/t/p/w500/6aW9gQnVgYx9wWwP6lGd6Z8M4sE.jpg",
  type: "tv"
},
{
  title: "Criminal Justice",
  tag: "Hotstar Special",
  year: "2019",
  certificate: "A",
  seasons: "3 Seasons",
  language: "Hindi",
  description: "A young man’s life changes forever after he becomes the prime suspect in a murder case.",
  genres: ["Crime", "Drama", "Mystery"],
  image: "https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sQX7V6czS4EzFqq.jpg",
  type: "tv"
},
{
  title: "Special Ops",
  tag: "Hotstar Special",
  year: "2020",
  certificate: "UA",
  seasons: "2 Seasons",
  language: "Hindi",
  description: "An intelligence officer tracks down a mastermind behind terrorist attacks.",
  genres: ["Action", "Thriller"],
  image: "https://image.tmdb.org/t/p/w500/8oHn5bS0nQf2X4XHkXc9EwQ8M6k.jpg",
  type: "tv"
},
{
  title: "The Night Manager",
  tag: "Trending",
  year: "2023",
  certificate: "A",
  seasons: "1 Season",
  language: "Hindi",
  description: "A hotel manager is recruited to infiltrate the inner circle of a powerful arms dealer.",
  genres: ["Crime", "Thriller"],
  image: "https://image.tmdb.org/t/p/w500/9nHqvZ7Kq8F6LxwZt2xW6u5Q4gL.jpg",
  type: "tv"
},
{
  title: "Anupamaa",
  tag: "Popular",
  year: "2020",
  certificate: "UA",
  seasons: "Ongoing",
  language: "Hindi",
  description: "A homemaker finds new strength and independence after years of sacrifice.",
  genres: ["Drama", "Family"],
  image: "https://image.tmdb.org/t/p/w500/mO6KX3W7VnF9u7lYtJQ5cH3pQzM.jpg",
  type: "tv"
},
{
  title: "Yeh Rishta Kya Kehlata Hai",
  tag: "Drama",
  year: "2009",
  certificate: "UA",
  seasons: "Ongoing",
  language: "Hindi",
  description: "A long-running family drama exploring relationships and traditions.",
  genres: ["Drama", "Romance"],
  image: "https://image.tmdb.org/t/p/w500/dVtC6Q7HkWz9FqX5uPzN7mB2LkJ.jpg",
  type: "tv"
},
{
  title: "Game of Thrones",
  tag: "International",
  year: "2011",
  certificate: "A",
  seasons: "8 Seasons",
  language: "English",
  description: "Noble families wage war against each other to gain control over the mythical land of Westeros.",
  genres: ["Fantasy", "Drama", "Action"],
  image: "https://image.tmdb.org/t/p/w500/u3bZgnGQ9T01sQX7V6czS4EzFqq.jpg",
  type: "tv"
},
{
  title: "Modern Family",
  tag: "Comedy",
  year: "2009",
  certificate: "UA",
  seasons: "11 Seasons",
  language: "English",
  description: "A mockumentary-style sitcom about three diverse families.",
  genres: ["Comedy", "Family"],
  image: "https://image.tmdb.org/t/p/w500/5uYw1Nn7A3Xw7P0yK3d6Xn8L2bQ.jpg",
  type: "tv"
},
{
  title: "The Mandalorian",
  tag: "Popular",
  year: "2019",
  certificate: "UA",
  seasons: "3 Seasons",
  language: "English",
  description: "A lone bounty hunter travels through the outer reaches of the galaxy.",
  genres: ["Sci-Fi", "Adventure"],
  image: "https://image.tmdb.org/t/p/w500/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg",
  type: "tv"
},
{
  title: "Loki",
  tag: "Marvel",
  year: "2021",
  certificate: "UA",
  seasons: "2 Seasons",
  language: "English",
  description: "The God of Mischief steps out of his brother’s shadow in a time-bending adventure.",
  genres: ["Fantasy", "Sci-Fi"],
  image: "https://image.tmdb.org/t/p/w500/kEl2t3OhXc3Zb9FBh1AuYzRTgZp.jpg",
  type: "tv"
},
{
  title: "WandaVision",
  tag: "Marvel",
  year: "2021",
  certificate: "UA",
  seasons: "1 Season",
  language: "English",
  description: "Wanda and Vision live ideal suburban lives that begin to unravel.",
  genres: ["Drama", "Fantasy"],
  image: "https://image.tmdb.org/t/p/w500/frobUz2X5Pc8OiVZU8Oo5K3NKMM.jpg",
  type: "tv"
},
{
  title: "The Falcon and the Winter Soldier",
  tag: "Marvel",
  year: "2021",
  certificate: "UA",
  seasons: "1 Season",
  language: "English",
  description: "Sam Wilson and Bucky Barnes team up in a global adventure.",
  genres: ["Action", "Adventure"],
  image: "https://image.tmdb.org/t/p/w500/6kbAMLteGO8yyewYau6bJ683sw7.jpg",
  type: "tv"
}
];



export default function Tv_Carousel() {

  const [current, setCurrent] = useState(0);
  const [thumbStart, setThumbStart] = useState(0);
  const visibleCount = 4;

  const nextThumb = () => {
    if (thumbStart + visibleCount < slides.length) {
      setThumbStart(thumbStart + 1);
    }
  };

  const prevThumb = () => {
    if (thumbStart > 0) {
      setThumbStart(thumbStart - 1);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];

  return (
    <div className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden bg-[#0f1014] text-white">

      {/* Background */}
      <img
        src={slide.image}
        alt={slide.title}
        className="absolute inset-0 w-full h-full object-cover scale-105 transition-all duration-[6000ms]"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/20" />

      {/* LEFT CONTENT */}
      <div className="absolute left-6 md:left-16 lg:left-24 bottom-20 md:bottom-28 max-w-[90%] md:max-w-xl space-y-3 z-10">

        <h1 className="text-2xl md:text-4xl font-serif tracking-wide">
          {slide.title}
        </h1>

        <p className="text-blue-400 text-sm md:text-[16px] font-semibold">
          {slide.tag}
        </p>

        <div className="flex flex-wrap items-center gap-2 text-gray-300 font-semibold text-xs md:text-[15px]">
          <span>{slide.year}</span>
          <span>•</span>
          <span>{slide.certificate}</span>
          <span>•</span>
          <span>{slide.language}</span>
        </div>

        <p className="text-gray-300 text-sm md:text-[15px] leading-relaxed max-w-[400px]">
          {slide.description}
        </p>

        <div className="flex flex-wrap gap-2 text-gray-300 text-sm md:text-[15px] font-semibold">
          {slide.genres.map((genre, i) => (
            <span key={i}>
              {genre}
              {i !== slide.genres.length - 1 && " |"}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-4">

          {/* Watch Now */}
          <button
            className="px-8 md:px-10 py-2 md:py-3 rounded-xl text-white font-semibold text-sm md:text-lg
            bg-gradient-to-r from-blue-800 to-pink-500
            hover:scale-105 transition duration-300 shadow-xl"
          >
            ▶ Watch Now
          </button>

          {/* Add Button */}
          <button
            className="w-10 h-10 md:w-14 md:h-14 rounded-xl bg-white/10 backdrop-blur-md
            flex items-center justify-center text-xl md:text-3xl
            hover:bg-white/20 transition"
          >
            +
          </button>

        </div>

      </div>

      {/* THUMBNAILS */}
      <div className="absolute bottom-6 md:bottom-10 right-4 md:right-12 flex items-center gap-3 z-20">

        {/* LEFT */}
        <button
          onClick={prevThumb}
          className="text-white w-8 h-8 md:w-10 md:h-10 flex items-center justify-center"
        >
          ❮
        </button>

        <div className="flex gap-2">

          {slides
            .slice(thumbStart, thumbStart + visibleCount)
            .map((item, index) => {

              const realIndex = thumbStart + index;

              return (
                <div
                  key={realIndex}
                  onClick={() => setCurrent(realIndex)}
                  className={`relative w-[60px] md:w-[80px] h-[40px] md:h-[50px] rounded-sm overflow-hidden cursor-pointer transition-all duration-300
                  ${
                    realIndex === current
                      ? "scale-110 border-2 border-white"
                      : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              );

            })}
        </div>

        {/* RIGHT */}
        <button
          onClick={nextThumb}
          className="text-white w-8 h-8 md:w-10 md:h-10 flex items-center justify-center"
        >
          ❯
        </button>

      </div>

    </div>
  );
}