import logo from './logo.svg';
import './App.css';
import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import MovieList from './components/MovieList';

function App() {
  return (
    <div className='App'>
      <Header />
      <Main />
      <Footer />
      <Movie />
      <MovieList />
    </div>
  );
}

export default App;
