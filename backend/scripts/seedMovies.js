const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

const additionalMovies = [
  // Action
  { title: 'Mad Max: Fury Road', genre: 'Action', rating: 8.1, year: 2015 },
  { title: 'Die Hard', genre: 'Action', rating: 8.2, year: 1988 },
  { title: 'John Wick', genre: 'Action', rating: 7.4, year: 2014 },
  { title: 'The Terminator', genre: 'Action', rating: 8.0, year: 1984 },
  { title: 'Lethal Weapon', genre: 'Action', rating: 7.6, year: 1987 },
  { title: 'Mission: Impossible - Fallout', genre: 'Action', rating: 7.7, year: 2018 },
  { title: 'Kill Bill: Vol. 1', genre: 'Action', rating: 8.1, year: 2003 },
  { title: 'The Bourne Identity', genre: 'Action', rating: 7.9, year: 2002 },
  
  // Comedy
  { title: 'Dumb and Dumber', genre: 'Comedy', rating: 7.3, year: 1994 },
  { title: 'Step Brothers', genre: 'Comedy', rating: 6.9, year: 2008 },
  { title: 'Anchorman', genre: 'Comedy', rating: 7.2, year: 2004 },
  { title: 'Super Troopers', genre: 'Comedy', rating: 7.1, year: 2001 },
  { title: 'Tropic Thunder', genre: 'Comedy', rating: 7.0, year: 2008 },
  { title: 'Mean Girls', genre: 'Comedy', rating: 7.1, year: 2004 },
  { title: 'Shaun of the Dead', genre: 'Comedy', rating: 7.9, year: 2004 },
  { title: '21 Jump Street', genre: 'Comedy', rating: 7.2, year: 2012 },

  // Drama
  { title: 'Good Will Hunting', genre: 'Drama', rating: 8.3, year: 1997 },
  { title: 'The Social Network', genre: 'Drama', rating: 7.7, year: 2010 },
  { title: 'A Beautiful Mind', genre: 'Drama', rating: 8.2, year: 2001 },
  { title: 'Schindlers List', genre: 'Drama', rating: 9.0, year: 1993 },
  { title: 'The Green Mile', genre: 'Drama', rating: 8.6, year: 1999 },
  { title: 'Whiplash', genre: 'Drama', rating: 8.5, year: 2014 },
  { title: 'Dead Poets Society', genre: 'Drama', rating: 8.1, year: 1989 },
  { title: 'The Pursuit of Happyness', genre: 'Drama', rating: 8.0, year: 2006 },

  // Sci-Fi
  { title: 'Blade Runner 2049', genre: 'Sci-Fi', rating: 8.0, year: 2017 },
  { title: 'The Martian', genre: 'Sci-Fi', rating: 8.0, year: 2015 },
  { title: 'Arrival', genre: 'Sci-Fi', rating: 7.9, year: 2016 },
  { title: 'Dune', genre: 'Sci-Fi', rating: 8.0, year: 2021 },
  { title: 'Ex Machina', genre: 'Sci-Fi', rating: 7.7, year: 2014 },
  { title: 'Minority Report', genre: 'Sci-Fi', rating: 7.6, year: 2002 },
  { title: 'Edge of Tomorrow', genre: 'Sci-Fi', rating: 7.9, year: 2014 },
  { title: 'Gravity', genre: 'Sci-Fi', rating: 7.7, year: 2013 },

  // Thriller
  { title: 'Se7en', genre: 'Thriller', rating: 8.6, year: 1995 },
  { title: 'The Silence of the Lambs', genre: 'Thriller', rating: 8.6, year: 1991 },
  { title: 'Zodiac', genre: 'Thriller', rating: 7.7, year: 2007 },
  { title: 'Shutter Island', genre: 'Thriller', rating: 8.2, year: 2010 },
  { title: 'Gone Girl', genre: 'Thriller', rating: 8.1, year: 2014 },
  { title: 'Prisoners', genre: 'Thriller', rating: 8.1, year: 2013 },
  { title: 'Nightcrawler', genre: 'Thriller', rating: 7.8, year: 2014 },
  { title: 'Memento', genre: 'Thriller', rating: 8.4, year: 2000 },

  // Horror
  { title: 'The Shining', genre: 'Horror', rating: 8.4, year: 1980 },
  { title: 'Get Out', genre: 'Horror', rating: 7.7, year: 2017 },
  { title: 'Hereditary', genre: 'Horror', rating: 7.3, year: 2018 },
  { title: 'The Conjuring', genre: 'Horror', rating: 7.5, year: 2013 },
  { title: 'It', genre: 'Horror', rating: 7.3, year: 2017 },
  { title: 'Halloween', genre: 'Horror', rating: 7.7, year: 1978 },
  { title: 'A Nightmare on Elm Street', genre: 'Horror', rating: 7.5, year: 1984 },
  { title: 'The Ring', genre: 'Horror', rating: 7.1, year: 2002 },

  // Romance
  { title: 'The Notebook', genre: 'Romance', rating: 7.8, year: 2004 },
  { title: 'Pride and Prejudice', genre: 'Romance', rating: 7.8, year: 2005 },
  { title: 'La La Land', genre: 'Romance', rating: 8.0, year: 2016 },
  { title: 'Before Sunrise', genre: 'Romance', rating: 8.1, year: 1995 },
  { title: 'Notting Hill', genre: 'Romance', rating: 7.2, year: 1999 },
  { title: 'A Walk to Remember', genre: 'Romance', rating: 7.3, year: 2002 },
  { title: 'Me Before You', genre: 'Romance', rating: 7.4, year: 2016 },
  { title: 'Crazy Rich Asians', genre: 'Romance', rating: 6.9, year: 2018 },

  // Animation
  { title: 'Spirited Away', genre: 'Animation', rating: 8.6, year: 2001 },
  { title: 'Spider-Man: Into the Spider-Verse', genre: 'Animation', rating: 8.4, year: 2018 },
  { title: 'Coco', genre: 'Animation', rating: 8.4, year: 2017 },
  { title: 'Wall-E', genre: 'Animation', rating: 8.4, year: 2008 },
  { title: 'Up', genre: 'Animation', rating: 8.3, year: 2009 },
  { title: 'Inside Out', genre: 'Animation', rating: 8.1, year: 2015 },
  { title: 'Finding Nemo', genre: 'Animation', rating: 8.2, year: 2003 },
  { title: 'Shrek', genre: 'Animation', rating: 7.9, year: 2001 },
];

async function seed() {
  const db = await open({
    filename: path.join(__dirname, '../../database.sqlite'),
    driver: sqlite3.Database
  });

  console.log('Seeding ' + additionalMovies.length + ' additional movies...');
  let count = 0;
  for (const m of additionalMovies) {
    const desc = 'A critically acclaimed ' + m.genre.toLowerCase() + ' movie.';
    const views = Math.floor(Math.random() * 5000) + 500;
    const thumb = 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=600'; // Generic placeholder
    
    await db.run(
      'INSERT INTO movies (title, description, genre, rating, release_year, thumbnail_url, views) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [m.title, desc, m.genre, m.rating, m.year, thumb, views]
    );
    count++;
  }
  
  console.log('Successfully seeded ' + count + ' movies!');
  process.exit(0);
}

seed();
