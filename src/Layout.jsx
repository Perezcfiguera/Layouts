import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./views/Home";
import { Navbar } from "./assets/components/Navbar";
import { Footer } from "./assets/components/Footer";
import Jumbotron from "./views/Jumbotron";




const Layout = () => {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/2" element={<Jumbotron />} />
       
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
};

export default Layout;