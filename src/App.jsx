import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { useEffect } from 'react';
import FilmCard from './components/FilmCard';
import { useFilmStore } from './store';
import MyDrawer from './components/MyDrawer'
import FilmPostModal from './components/FIlmPostModal';

function App() {
  const { films, getFilms } = useFilmStore();
  
  useEffect(() => {
    getFilms(10, 1)
  }, [getFilms])
  
  console.log(films)

  return (
    <Box sx={{ display: 'flex' }}>
      <MyDrawer></MyDrawer>
      <Box component="main" sx={{ p: 3 }}>
        <Toolbar />
          {films.map(e => <FilmCard key={e.film_id + e.title} film_id={e.film_id} title={e.title} description={e.description}></FilmCard>)}
      </Box>
      <FilmPostModal></FilmPostModal>
    </Box>
  );
}

export default App;
