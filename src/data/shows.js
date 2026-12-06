
const shows = [
  {
    id: 1,
    title: "Interstellar",
    genre: "Sci-Fi",
    year: 2014,
    rating: 8.7,
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    description: "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars."
  },
  {
    id: 2,
    title: "Inception",
    genre: "Sci-Fi",
    year: 2010,
    rating: 8.8,
    poster: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    description: "A skilled thief enters people's dreams to steal secrets and faces his most challenging mission yet."
  },
  {
    id: 3,
    title: "The Dark Knight",
    genre: "Action",
    year: 2008,
    rating: 9.0,
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    description: "Batman faces a dangerous criminal who challenges Gotham City's sense of order."
  },
  {
    id: 4,
    title: "The Hangover",
    genre: "Comedy",
    year: 2009,
    rating: 7.7,
    poster: "https://image.tmdb.org/t/p/w500/A0uS9rHR56FeBtpjVki16M5xxSW.jpg",
    description: "Three friends wake up after a wild night in Las Vegas and try to figure out what happened."
  },
  {
    id: 5,
    title: "Joker",
    genre: "Drama",
    year: 2019,
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    description: "A struggling comedian faces rejection and hardship in Gotham City."
  },
  {
    id: 6,
    title: "The Matrix",
    genre: "Sci-Fi",
    year: 1999,
    rating: 8.7,
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    description: "A computer programmer discovers that the world he knows is not what it seems."
  },
  {
    id: 7,
    title: "Home Alone",
    genre: "Comedy",
    year: 1990,
    rating: 7.7,
    poster: "https://image.tmdb.org/t/p/w500/onTSipZ8R3bliBdKfPtsDuHTdlL.jpg",
    description: "A young boy is accidentally left home alone during the Christmas holidays."
  },
  {
    id: 8,
    title: "Titanic",
    genre: "Drama",
    year: 1997,
    rating: 7.9,
    poster: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
    description: "Two young people from different backgrounds meet aboard the famous ocean liner."
  },
  {
    id: 9,
    title: "Gladiator",
    genre: "Action",
    year: 2000,
    rating: 8.5,
    poster: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    description: "A Roman general loses everything and fights to restore his honor."
  },
  {
    id: 10,
    title: "Coco",
    genre: "Animation",
    year: 2017,
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    description: "A young aspiring musician discovers his family's history in the Land of the Dead."
  },
  {
    id: 11,
    title: "Avatar",
    genre: "Sci-Fi",
    year: 2009,
    rating: 7.9,
    poster: "https://image.tmdb.org/t/p/w500/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    description: "A former Marine explores the alien world of Pandora and becomes part of its conflict."
  },
  {
    id: 12,
    title: "Avengers: Endgame",
    genre: "Action",
    year: 2019,
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    description: "The Avengers attempt to reverse the devastating consequences of a universal threat."
  },
  {
    id: 13,
    title: "Spider-Man: No Way Home",
    genre: "Action",
    year: 2021,
    rating: 8.2,
    poster: "https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg",
    description: "Peter Parker faces unexpected challenges when the boundaries between worlds begin to break."
  },
  {
    id: 14,
    title: "Finding Nemo",
    genre: "Animation",
    year: 2003,
    rating: 8.2,
    poster: "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg",
    description: "A clownfish travels across the ocean to find his missing son."
  },
  {
    id: 15,
    title: "Toy Story",
    genre: "Animation",
    year: 1995,
    rating: 8.3,
    poster: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
    description: "A group of toys comes to life when humans are not around."
  },
  {
    id: 16,
    title: "Forrest Gump",
    genre: "Drama",
    year: 1994,
    rating: 8.8,
    poster: "https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg",
    description: "A kind-hearted man experiences remarkable moments throughout several decades of American history."
  },
  {
    id: 17,
    title: "The Shawshank Redemption",
    genre: "Drama",
    year: 1994,
    rating: 9.3,
    poster: "https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg",
    description: "Two prisoners build an unexpected friendship while holding on to hope for a better future."
  },
  {
    id: 18,
    title: "Jurassic Park",
    genre: "Sci-Fi",
    year: 1993,
    rating: 8.2,
    poster: "https://image.tmdb.org/t/p/w500/oU7Oq2kFAAlGqbU4VoAE36g4hoI.jpg",
    description: "A theme park featuring cloned dinosaurs becomes the setting for an unexpected disaster."
  },
  {
    id: 19,
    title: "Pirates of the Caribbean",
    genre: "Action",
    year: 2003,
    rating: 8.1,
    poster: "https://image.tmdb.org/t/p/w500/poHwCZeWzJCShH7tOjg8RIoyjcw.jpg",
    description: "Captain Jack Sparrow embarks on an adventure involving pirates and a mysterious curse."
  },
  {
    id: 20,
    title: "The Lion King",
    genre: "Animation",
    year: 1994,
    rating: 8.5,
    poster: "https://image.tmdb.org/t/p/w500/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg",
    description: "A young lion learns about responsibility and his place in the circle of life."
  },
  {
    id: 21,
    title: "Shrek",
    genre: "Animation",
    year: 2001,
    rating: 7.9,
    poster: "https://image.tmdb.org/t/p/w500/iB64vpL3dIObOtMZgX3RqdVdQDc.jpg",
    description: "An ogre sets out on an adventure to rescue a princess and reclaim his peaceful home."
  },
  {
    id: 22,
    title: "Home Alone 2",
    genre: "Comedy",
    year: 1992,
    rating: 6.9,
    poster: "https://image.tmdb.org/t/p/w500/uuitWHpJwxD1wruFl2nZHIb4UGN.jpg",
    description: "Kevin gets separated from his family again and finds himself in New York City."
  },
  {
    id: 23,
    title: "Iron Man",
    genre: "Action",
    year: 2008,
    rating: 7.9,
    poster: "https://image.tmdb.org/t/p/w500/78lPtwv72eTNqFW9COBYI0dWDJa.jpg",
    description: "A brilliant inventor creates an advanced suit and begins a new chapter in his life."
  },
  {
    id: 24,
    title: "Doctor Strange",
    genre: "Sci-Fi",
    year: 2016,
    rating: 7.5,
    poster: "https://image.tmdb.org/t/p/w500/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg",
    description: "A talented surgeon discovers the world of mystical arts after a life-changing accident."
  },
  {
    id: 25,
    title: "Dune",
    genre: "Sci-Fi",
    year: 2021,
    rating: 8.0,
    poster: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    description: "A young nobleman travels to a dangerous desert planet filled with valuable resources and political conflict."
  },
  {
    id: 26,
    title: "Whiplash",
    genre: "Drama",
    year: 2014,
    rating: 8.5,
    poster: "https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg",
    description: "A young drummer pushes himself to become an exceptional musician under a demanding instructor."
  },
  {
    id: 27,
    title: "The Conjuring",
    genre: "Horror",
    year: 2013,
    rating: 7.5,
    poster: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    description: "Paranormal investigators look into disturbing events surrounding a family in an old farmhouse."
  },
  {
    id: 28,
    title: "Pulp Fiction",
    genre: "Drama",
    year: 1994,
    rating: 8.9,
    poster: "https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    description: "Several interconnected stories unfold in the criminal underworld of Los Angeles."
  },
  {
    id: 29,
    title: "Fight Club",
    genre: "Drama",
    year: 1999,
    rating: 8.8,
    poster: "https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg",
    description: "An office worker forms an unusual friendship that leads to an underground movement."
  },
  {
    id: 30,
    title: "Harry Potter and the Philosopher's Stone",
    genre: "Fantasy",
    year: 2001,
    rating: 7.6,
    poster: "https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg",
    description: "A young boy discovers he is a wizard and begins his first year at a magical school."
  },
  {
    id: 31,
    title: "Get Out",
    genre: "Horror",
    year: 2017,
    rating: 7.8,
    poster: "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg",
    description: "A young man visits his girlfriend's family and begins to uncover a disturbing secret."
  },
  {
    id: 32,
    title: "A Quiet Place",
    genre: "Horror",
    year: 2018,
    rating: 7.5,
    poster: "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    description: "A family struggles to survive in a world where making noise can attract dangerous creatures."
  }
];

export default shows;
