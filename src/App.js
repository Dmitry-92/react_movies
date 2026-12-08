import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import MovieList from './components/MovieList';
import Movie from './components/Movie';

function App() {
  return (
    <div className='App'>
      <Header />
      <Main />
      <Footer />
      <Movie />
      <MovieList movies={[]} />
    </div>
  );
}

export default App;
