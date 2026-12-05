import './App.css';
import { Routes, Route } from 'react-router-dom';
import Header from './Header';
import Home from './Page/Home';

const App = () => {

  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />}/>
      </Routes>
    </>
  )
}

export default App;