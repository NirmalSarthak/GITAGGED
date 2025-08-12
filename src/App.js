import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import UpperNav from "./Component/UpperNav/UpperNav";
import Navbar from "./Component/Navbar/Navbar";
import LastInfobar from "./Component/LastInfobar/LastInfobar";
import Footerlast from "./Component/Footerlast/Footerlast";
import MainCont from "./Component/MainCont/MainCont";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Offcannav from "./Component/Offcannav/Offcannav";
import Login from "./Component/Login/Login";
import Register from "./Component/Login/Register"
import PaintingsPage from './Component/Pages/PaintingsPage'
import TextilesPage from './Component/Pages/TextilesPage'
import SpicesPage from './Component/Pages/Spices'
import HandicraftsPage from './Component/Pages/HandicraftsPage'
import Aboutus from './Component/Pages/Aboutus'
import Contactus from './Component/Pages/Contactus'

function App() {
  return (
    <>
      <BrowserRouter>
        <UpperNav />
        <Navbar />
        <Routes>
          <Route path="/" element={<><LastInfobar /><MainCont /></>}></Route>
          <Route path="/offcan" element={<><Offcannav/></>}></Route>
          <Route path="/login" element={<Login/>}></Route>
          <Route path="/register" element={<Register/>}></Route>
          <Route path="/mainpage" element={<MainCont/>}></Route>
          <Route path="/painting" element={<PaintingsPage />} />
          <Route path="/textiles" element={<TextilesPage />} />
          <Route path="/spices" element={<SpicesPage />} />
          <Route path="/handicraft" element={<HandicraftsPage />} />
          <Route path="/about" element={<Aboutus/>} />
          <Route path="/contact" element={<Contactus/>} />

        </Routes>
      </BrowserRouter>

      
      
      <Footerlast />
      {/* <Offcanvas1/> */}
    </>
  );
}

export default App;
