import {BrowserRouter, Routes, Route} from "react-router-dom"
import Navbar from "./Navbar"
import Home from "./page/Home"
import About from "./page/About"


function App() {
  return (
    
    <BrowserRouter>
    <Navbar/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
