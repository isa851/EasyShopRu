import Header from "./widgets/header/Heeader";
import Footer from "./widgets/footer/Footer";
import HomePage from "./HomePage";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./global.scss";
import "./burgerMenu.scss";
import Deteil from "./widgets/deteil/Deteil";

function App() {


  return (
    <div>
      <Router>
      <Header /> 
      <Routes>
        <Route path="/deteil" element={<Deteil />} />
        <Route path="/" element={<HomePage />} />
      </Routes>
      <Footer />
    </Router>
    </div>
  );
}

export default App;
