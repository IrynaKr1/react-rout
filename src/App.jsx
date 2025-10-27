import { BrowserRouter, Route, Routes } from 'react-router';
import './App.css';
import Home from './components/HomeComponent';
import PageNotFound from './components/PageNotFound';
import MainPage from './pages/MainPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<MainPage />} />
        <Route path='/songs/:songId' element={<MainPage />} />
        <Route path='*' element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
