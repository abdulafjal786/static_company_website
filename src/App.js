import logo from './logo.svg';
import './App.css';
import { Navbar } from './components/navbar/Navbar';
import { HomePage } from './components/home/HomePage';
import { About } from './components/home/About';
import { Home } from './components/home/Home';
import Footer from './components/footer/Footer';
import { MangeData } from './components/itdose/MangeData';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Service } from './components/mainservice/Service';
import { AboutUs } from './components/mainservice/AboutUs';
import { Contactus } from './components/mainservice/Contactus';
import { Team } from './components/home/Team';
import { Blog } from './components/mainservice/Blog';
import { Career } from './components/mainservice/Career';

function App() {
  return (
  
    <BrowserRouter>
      <Navbar/>
    <Routes>
      <Route path='' element={<Home/>}/>
      <Route path='/service' element={<Service/>}/>
      <Route path='/about' element={<AboutUs/>}/>
      {/* <Route path='/enquiry' element={<AboutUs/>}/> */}
      <Route path='/contact' element={<Contactus/>}/>
      <Route path='/team' element={<Team/>}/>
      <Route path='/blog' element={<Blog/>}/>
      <Route path='/career' element={<Career/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
  );
}

export default App;
