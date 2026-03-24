interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
  genre: Genre;
  description?: string;
  director?: string;
}

const GENRES = ['comedy', 'drama', 'action', 'horror', 'sci-fi'] as const;

type Genre = typeof GENRES[number];

type SortBy = 'year' | 'rating' | 'title';

type MovieCard = Pick<Movie, 'id' | 'title' | 'year' | 'rating'>;
type MovieFull = Readonly<Movie>;

function filterByGenre(movies: Movie[], genre: Genre): Movie[] {
  return movies.filter(movie => movie.genre === genre);
}

function sortMovies(movies: Movie[], by: SortBy): Movie[] {
  return movies.sort((a, b) => {
    if (by === 'year' || by === 'rating') {
      return a[by] - b[by];
    } else {
      return a[by].localeCompare(b[by]);
    }
  });
}

function toCard(movie: Movie): MovieCard {
  return {
    id: movie.id,
    title: movie.title,
    year: movie.year,
    rating: movie.rating
  };
}

const GENRE_EMOJI = {
  comedy: '😂',
  drama: '😢',
  action: '💥',
  horror: '👻',
  'sci-fi': '🚀'
} as const;

type GenreEmoji = typeof GENRE_EMOJI;

const movies: Movie[] = [
  { id: 1, title: 'Movie 1', year: 2020, rating: 7.5, genre: 'comedy', description: 'A funny movie', director: 'Director 1' },
  { id: 2, title: 'Movie 2', year: 2019, rating: 8.0, genre: 'action', description: 'An action-packed movie', director: 'Director 2' }
];

const comedyMovies = filterByGenre(movies, 'comedy');
const sortedMovies = sortMovies(movies, 'year');
const movieCard = toCard(movies[0]);

const emoji = GENRE_EMOJI['comedy'];