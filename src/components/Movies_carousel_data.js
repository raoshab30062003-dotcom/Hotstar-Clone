const slides=[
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
export default slides;