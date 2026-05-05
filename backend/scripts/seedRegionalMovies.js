const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

const regionalMovies = [
  // Telugu
  { title: 'Baahubali: The Beginning', genre: 'Telugu', rating: 8.0, year: 2015 },
  { title: 'Baahubali 2: The Conclusion', genre: 'Telugu', rating: 8.2, year: 2017 },
  { title: 'RRR', genre: 'Telugu', rating: 7.8, year: 2022 },
  { title: 'Pushpa: The Rise', genre: 'Telugu', rating: 7.6, year: 2021 },
  { title: 'Arjun Reddy', genre: 'Telugu', rating: 8.0, year: 2017 },
  { title: 'Ala Vaikunthapurramuloo', genre: 'Telugu', rating: 7.3, year: 2020 },
  { title: 'Magadheera', genre: 'Telugu', rating: 7.7, year: 2009 },
  { title: 'Eega', genre: 'Telugu', rating: 7.7, year: 2012 },
  { title: 'Kalki 2898 AD', genre: 'Telugu', rating: 7.5, year: 2024 },
  { title: 'Jersey', genre: 'Telugu', rating: 8.5, year: 2019 },

  // Tamil
  { title: 'Vikram', genre: 'Tamil', rating: 8.3, year: 2022 },
  { title: 'Master', genre: 'Tamil', rating: 7.3, year: 2021 },
  { title: 'Kaithi', genre: 'Tamil', rating: 8.4, year: 2019 },
  { title: '96', genre: 'Tamil', rating: 8.5, year: 2018 },
  { title: 'Ratsasan', genre: 'Tamil', rating: 8.3, year: 2018 },
  { title: 'Enthiran (Robot)', genre: 'Tamil', rating: 7.1, year: 2010 },
  { title: 'Jai Bhim', genre: 'Tamil', rating: 8.8, year: 2021 },
  { title: 'Sivaji: The Boss', genre: 'Tamil', rating: 7.5, year: 2007 },
  { title: 'Nayagan', genre: 'Tamil', rating: 8.6, year: 1987 },
  { title: 'Ponniyin Selvan: Part I', genre: 'Tamil', rating: 7.6, year: 2022 },

  // English
  { title: 'Oppenheimer', genre: 'English', rating: 8.3, year: 2023 },
  { title: 'Barbie', genre: 'English', rating: 6.9, year: 2023 },
  { title: 'The Batman', genre: 'English', rating: 7.8, year: 2022 },
  { title: 'Top Gun: Maverick', genre: 'English', rating: 8.3, year: 2022 },
  { title: 'Avatar: The Way of Water', genre: 'English', rating: 7.6, year: 2022 },
  { title: 'Everything Everywhere All at Once', genre: 'English', rating: 7.8, year: 2022 },
  { title: 'Dune: Part Two', genre: 'English', rating: 8.6, year: 2024 },
  { title: 'Joker', genre: 'English', rating: 8.4, year: 2019 },
  { title: 'Avengers: Endgame', genre: 'English', rating: 8.4, year: 2019 },
  { title: 'Spider-Man: Across the Spider-Verse', genre: 'English', rating: 8.6, year: 2023 }
];

async function seed() {
  const db = await open({
    filename: path.join(__dirname, '../../database.sqlite'),
    driver: sqlite3.Database
  });

  console.log('Seeding ' + regionalMovies.length + ' regional/english movies...');
  let count = 0;
  for (const m of regionalMovies) {
    const desc = 'A highly rated ' + m.genre.toLowerCase() + ' blockbuster movie.';
    const views = Math.floor(Math.random() * 8000) + 1500;
    const thumb = 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=600'; // Theater placeholder
    
    await db.run(
      'INSERT INTO movies (title, description, genre, rating, release_year, thumbnail_url, views) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [m.title, desc, m.genre, m.rating, m.year, thumb, views]
    );
    count++;
  }
  
  console.log('Successfully seeded ' + count + ' regional movies!');
  process.exit(0);
}

seed();
