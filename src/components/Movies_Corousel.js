import { useState, useEffect } from "react";


const slides = [
  {
    "title": "Hamilton",
    "tag": "Trending",
    "year": "2020",
    "certificate": "PG-13",
    "duration": "2h 40m",
    "language": "English",
    "description": "A filmed version of the Broadway musical about founding father Alexander Hamilton.",
    "genres": ["Musical", "Drama", "History"],
    "image": "https://image.tmdb.org/t/p/w500/qVY5C8Z1fGbnJr2b6XDeNzJLnuK.jpg"
  },
  {
    "title": "Mulan",
    "tag": "Popular",
    "year": "2020",
    "certificate": "PG-13",
    "duration": "1h 55m",
    "language": "English",
    "description": "A young woman disguises herself as a soldier to save her father.",
    "genres": ["Action", "Adventure", "Drama"],
    "image": "https://image.tmdb.org/t/p/w500/aalvVxkHBl6VC3O6M9dZ3i2bGFA.jpg"
  },
  {
    "title": "Ford v Ferrari",
    "tag": "Action",
    "year": "2019",
    "certificate": "PG-13",
    "duration": "2h 32m",
    "language": "English",
    "description": "American car designer Carroll Shelby and driver Ken Miles battle corporate interference to build a revolutionary race car.",
    "genres": ["Drama", "Sport"],
    "image": "https://image.tmdb.org/t/p/w500/6ApDtO7xaWAfPqfi2IARXIzj8QS.jpg"
  },
  {
    "title": "Cruella",
    "tag": "Trending",
    "year": "2021",
    "certificate": "PG-13",
    "duration": "2h 14m",
    "language": "English",
    "description": "The rebellious early days of one of cinema’s most notorious – and notoriously fashionable – villains.",
    "genres": ["Comedy", "Crime", "Drama"],
    "image": "https://image.tmdb.org/t/p/w500/A0fKMH7MbEY5eF0bcS6iv5gVGNw.jpg"
  },
  {
    "title": "Avengers: Endgame",
    "tag": "Blockbuster",
    "year": "2019",
    "certificate": "PG-13",
    "duration": "3h 1m",
    "language": "English",
    "description": "The Avengers assemble once more to reverse the effects of Thanos’ snap.",
    "genres": ["Action", "Adventure", "Sci-Fi"],
    "image": "https://image.tmdb.org/t/p/w500/ulzhLuWrPK07P1YkdWQLZnQh1JL.jpg"
  },
  {
    "title": "Black Panther",
    "tag": "Hit",
    "year": "2018",
    "certificate": "PG-13",
    "duration": "2h 14m",
    "language": "English",
    "description": "T’Challa returns home to Wakanda to take his throne but faces a powerful enemy.",
    "genres": ["Action", "Adventure", "Sci-Fi"],
    "image": "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg"
  },
  {
    "title": "Titanic",
    "tag": "Classic",
    "year": "1997",
    "certificate": "PG-13",
    "duration": "3h 14m",
    "language": "English",
    "description": "A love story unfolds aboard the doomed RMS Titanic.",
    "genres": ["Drama", "Romance"],
    "image": "https://image.tmdb.org/t/p/w500/kHXEpyfl6zqn8a6YuozZUujufXf.jpg"
  },
  {
    "title": "The Sixth Sense",
    "tag": "Thriller",
    "year": "1999",
    "certificate": "PG-13",
    "duration": "1h 47m",
    "language": "English",
    "description": "A boy who communicates with spirits seeks help from a troubled psychologist.",
    "genres": ["Drama", "Mystery", "Thriller"],
    "image": "https://image.tmdb.org/t/p/w500/fQYjG4UlfyBTyXRKkRrN5LGW3sj.jpg"
  },
  {
    "title": "Life of Pi",
    "tag": "Drama",
    "year": "2012",
    "certificate": "PG",
    "duration": "2h 7m",
    "language": "English",
    "description": "A young man survives a disaster at sea in a lifeboat with a Bengal tiger.",
    "genres": ["Adventure", "Drama"],
    "image": "https://image.tmdb.org/t/p/w500/ylXCdC106IKiarftHkcacasaAcb.jpg"
  },
  {
    "title": "Deadpool",
    "tag": "Comedy",
    "year": "2016",
    "certificate": "R",
    "duration": "1h 48m",
    "language": "English",
    "description": "A wise-cracking mercenary gets experimented on and becomes immortal.",
    "genres": ["Action", "Comedy"],
    "image": "https://image.tmdb.org/t/p/w500/fSRb7vyIP8rQpL0I47P3qUsEKX3.jpg"
  },
  {
    "title": "Ready or Not",
    "tag": "Horror",
    "year": "2019",
    "certificate": "R",
    "duration": "1h 35m",
    "language": "English",
    "description": "A bride’s wedding night takes a deadly turn as she’s hunted by in-laws.",
    "genres": ["Comedy", "Horror"],
    "image": "https://image.tmdb.org/t/p/w500/6Zbi0qmGtPH2VwYwW6rhz8Yiub.jpg"
  },
  {
    "title": "Independence Day",
    "tag": "Action",
    "year": "1996",
    "certificate": "PG-13",
    "duration": "2h 25m",
    "language": "English",
    "description": "Humanity fights back after an alien invasion decimates major cities.",
    "genres": ["Action", "Sci-Fi"],
    "image": "https://image.tmdb.org/t/p/w500/jKcxIeZqpbzeK742pKHUwQ86Rpj.jpg"
  },
  {
    "title": "The Jungle Book",
    "tag": "Family",
    "year": "2016",
    "certificate": "PG",
    "duration": "1h 46m",
    "language": "English",
    "description": "A live-action retelling of the classic about Mowgli and his animal friends.",
    "genres": ["Adventure", "Family"],
    "image": "https://image.tmdb.org/t/p/w500/rZxgLZFC5DtKxGBpFYNarH1XLZI.jpg"
  },
  {
    "title": "Butterfly",
    "tag": "Hotstar Original",
    "year": "2022",
    "certificate": "UA",
    "duration": "2h 0m",
    "language": "Telugu",
    "description": "A woman caught in a dangerous situation fights to survive.",
    "genres": ["Thriller", "Mystery"],
    "image": "https://image.tmdb.org/t/p/w500/placeholder.png"
  },
  {
    "title": "Babli Bouncer",
    "tag": "Hotstar Original",
    "year": "2022",
    "certificate": "UA",
    "duration": "1h 58m",
    "language": "Hindi",
    "description": "A street-smart woman becomes a nightclub bouncer.",
    "genres": ["Drama", "Comedy"],
    "image": "https://image.tmdb.org/t/p/w500/placeholder.png"
  },
  {
    "title": "Bloody Ishq",
    "tag": "Hotstar Original",
    "year": "2024",
    "certificate": "UA",
    "duration": "2h 5m",
    "language": "Hindi",
    "description": "A horror thriller involving paranormal encounters.",
    "genres": ["Horror", "Thriller"],
    "image": "https://image.tmdb.org/t/p/w500/placeholder.png"
  },
  {
    "title": "Sweet Dreams",
    "tag": "Hotstar Original",
    "year": "2025",
    "certificate": "UA",
    "duration": "1h 49m",
    "language": "Hindi",
    "description": "A romantic drama about love and ambition.",
    "genres": ["Romance", "Drama"],
    "image": "https://image.tmdb.org/t/p/w500/placeholder.png"
  },
  {
    "title": "Black Panther: Wakanda Forever",
    "tag": "Blockbuster",
    "year": "2022",
    "certificate": "PG-13",
    "duration": "2h 41m",
    "language": "English",
    "description": "The leaders of Wakanda fight to protect their nation after the death of King T’Challa.",
    "genres": ["Action", "Adventure"],
    "image": "https://image.tmdb.org/t/p/w500/sgp5XGdl1tE3ysAf4UBRlUD7SHz.jpg"
  },
  {
    "title": "Doctor Strange in the Multiverse of Madness",
    "tag": "Popular",
    "year": "2022",
    "certificate": "PG-13",
    "duration": "2h 6m",
    "language": "English",
    "description": "Doctor Strange navigates the multiverse with shocking consequences.",
    "genres": ["Action", "Fantasy"],
    "image": "https://image.tmdb.org/t/p/w500/9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg"
  }
]



export default function Movies_Carousel() {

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
      setCurrent(prev =>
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
          <span>{slide.duration}</span>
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

          {/* Watch Button */}
          <button className="
            px-8 md:px-10 py-2 md:py-3
            rounded-xl text-white font-semibold text-sm md:text-lg
            bg-gradient-to-r from-blue-800 to-pink-500
            hover:scale-105 transition duration-300 shadow-xl
          ">
            ▶ Watch Now
          </button>

          {/* Add Button */}
          <button className="
            w-10 h-10 md:w-14 md:h-14
            rounded-xl bg-white/10 backdrop-blur-md
            flex items-center justify-center
            text-xl md:text-3xl
            hover:bg-white/20 transition
          ">
            +
          </button>

        </div>
      </div>

      {/* THUMBNAILS */}
      <div className="absolute bottom-6 md:bottom-10 right-4 md:right-12 flex items-center gap-3 z-20">

        {/* LEFT ARROW */}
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
                  className={`relative
                    w-[60px] md:w-[80px]
                    h-[40px] md:h-[50px]
                    rounded-sm overflow-hidden cursor-pointer
                    transition-all duration-300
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

        {/* RIGHT ARROW */}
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