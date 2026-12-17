const Sports = [
  {
    id: 1,
    title: "India vs Zimbabwe: Super 8 Highlights",
    type: "cricket",
    category: "Match Highlights",
    origin: "International",
    players: 11,
    popularity: "Very High",
    description:
      "Watch the match highlights of India vs Zimbabwe in the Super 8 stage.",
    image:
      "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Australia W vs India W: 2nd ODI",
    type: "cricket",
    category: "Live / ODI",
    origin: "International",
    players: 11,
    popularity: "High",
    description:
      "Full coverage of the 2nd ODI between Australia Women and India Women.",
    image:
      "https://images.unsplash.com/photo-1546519638-68e109acd27d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Hardik's 23-ball 50* vs ZIM",
    type: "cricket",
    category: "Match Performance",
    origin: "International",
    players: 11,
    popularity: "Very High",
    description:
      "Hardik Pandya smashes a blazing half-century in the Super 8 clash.",
    image:
      "https://images.unsplash.com/photo-1624526267942-ab0ff8a6e972?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "IND vs ZIM: 1st Innings Highlights",
    type: "cricket",
    category: "Match Highlights",
    origin: "International",
    players: 11,
    popularity: "Very High",
    description:
      "Top moments from the 1st innings between India and Zimbabwe.",
    image:
      "https://images.unsplash.com/photo-1624880357913-a8539238245b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    title: "Rohit Sharma 100 vs Australia",
    type: "cricket",
    category: "Match Performance",
    origin: "International",
    players: 11,
    popularity: "Very High",
    description:
      "Rohit Sharma scores a commanding century against Australia.",
    image:
      "https://images.unsplash.com/photo-1560012057-437fbc2f1ff3?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    title: "India vs Pakistan: T20 Thriller",
    type: "cricket",
    category: "Match Highlights",
    origin: "International",
    players: 11,
    popularity: "Very High",
    description:
      "Relive the nail-biting T20 clash between India and Pakistan.",
    image:
      "https://images.unsplash.com/photo-1505842465776-3d90f6163102?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 7,
    title: "Virat Kohli 82* vs Pakistan",
    type: "cricket",
    category: "Match Performance",
    origin: "International",
    players: 11,
    popularity: "Very High",
    description:
      "Kohli’s unforgettable 82* in a high-pressure match.",
    image:
      "https://images.unsplash.com/photo-1504457040838-9d5a5b8b3e75?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 8,
    title: "England vs NZ: ODI Highlights",
    type: "cricket",
    category: "Match Highlights",
    origin: "International",
    players: 11,
    popularity: "High",
    description:
      "Top plays and key wickets from ENG vs NZ ODI showdown.",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 9,
    title: "Shubman Gill 90 vs SA",
    type: "cricket",
    category: "Match Performance",
    origin: "International",
    players: 11,
    popularity: "High",
    description:
      "Gill anchors the innings with a classy 90-run knock.",
    image:
      "https://images.unsplash.com/photo-1606923829579-0cb981a83e2c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 10,
    title: "IPL Final 2025 Highlights",
    type: "cricket",
    category: "League Highlights",
    origin: "India",
    players: 11,
    popularity: "Very High",
    description:
      "All the action from the thrilling IPL 2025 Final match.",
    image:
      "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=900&q=80",
  },

  {
    id: 11,
    title: "CSK vs MI: Super Over Drama",
    type: "cricket",
    category: "Match Highlights",
    origin: "India",
    players: 11,
    popularity: "Very High",
    description:
      "A dramatic Super Over finish between Chennai and Mumbai.",
    image:
      "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 12,
    title: "KL Rahul 75 vs England",
    type: "cricket",
    category: "Match Performance",
    origin: "International",
    players: 11,
    popularity: "High",
    description:
      "KL Rahul plays a stylish 75-run innings under pressure.",
    image:
      "https://images.unsplash.com/photo-1593766788306-28561086694e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 13,
    title: "SA vs AUS: Test Day 1",
    type: "cricket",
    category: "Test Match",
    origin: "International",
    players: 11,
    popularity: "High",
    description:
      "Highlights from Day 1 of the intense Test match battle.",
    image:
      "https://images.unsplash.com/photo-1600240644455-3edc55c375fe?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 14,
    title: "India U19 vs England U19",
    type: "cricket",
    category: "Youth Cricket",
    origin: "International",
    players: 11,
    popularity: "Medium",
    description:
      "Exciting moments from the Under-19 international clash.",
    image:
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 15,
    title: "Asia Cup Final Highlights",
    type: "cricket",
    category: "Tournament Final",
    origin: "Asia",
    players: 11,
    popularity: "Very High",
    description:
      "Complete highlights from the Asia Cup Final showdown.",
    image:
      "https://images.unsplash.com/photo-1628890923662-2cb23c2e2f7b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 16,
    title: "Bumrah 5 Wickets vs NZ",
    type: "cricket",
    category: "Bowling Performance",
    origin: "International",
    players: 11,
    popularity: "High",
    description:
      "Bumrah delivers a match-winning 5-wicket haul.",
    image:
      "https://images.unsplash.com/photo-1606925797300-0b35e9f4d8f7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 17,
    title: "Women's T20 World Cup Final",
    type: "cricket",
    category: "Tournament Highlights",
    origin: "International",
    players: 11,
    popularity: "High",
    description:
      "Key moments from the Women's T20 World Cup Final.",
    image:
      "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 18,
    title: "Jadeja 40* Finisher Knock",
    type: "cricket",
    category: "Match Performance",
    origin: "International",
    players: 11,
    popularity: "High",
    description:
      "Jadeja finishes the chase with a calm unbeaten 40.",
    image:
      "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 19,
    title: "India vs England Super 8",
    type: "cricket",
    category: "Match Highlights",
    origin: "International",
    players: 11,
    popularity: "Very High",
    description:
      "Super 8 clash packed with sixes and drama.",
    image:
      "https://images.unsplash.com/photo-1595433562696-90c7f6e0f8b6?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 20,
    title: "World Cup Opening Match",
    type: "cricket",
    category: "World Cup",
    origin: "International",
    players: 11,
    popularity: "Very High",
    description:
      "Highlights from the grand opening match.",
    image:
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=900&q=80",
  },
];

export default Sports;