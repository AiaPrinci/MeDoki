import './App.css';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './Header';
import Home from './Page/Home';
import Footer from './Footer';
import LogIn from './log/login';
import SignUp from './log/signup';
import MeDoki from './MeDoki';
import ProtectedRoute from './ProdectedRoute';
import Profile from './profile';
import Symptoms from './MeDoki/Symptoms';
import Details from './MeDoki/Details';
import WarningSigns from './MeDoki/WarningSigns';
import Results from './MeDoki/Results';

const App = () => {
  const { pathname } = useLocation();
  const hideLayout = ['/login', '/signup'].includes(pathname);

  return (
    <>
      {!hideLayout && <Header />}
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/login' element={<LogIn />} />
        <Route path='/signup' element={<SignUp />}/>
        <Route path='/medoki' element={
          <ProtectedRoute>
            <MeDoki />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="symptoms" replace />} />
          <Route path="symptoms" element={<Symptoms />} />
          <Route path="details" element={<Details />}/>
          <Route path="warningsigns" element={<WarningSigns />}/>
          <Route path="results" element={<Results />}/>
        </Route>
        <Route path='/profile' element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
      </Routes>
      {!hideLayout && <Footer />}
    </>
  )
}

export default App;