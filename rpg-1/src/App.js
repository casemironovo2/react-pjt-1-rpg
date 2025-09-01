import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Page1 from "./Page1";
import Page2 from "./Page2";
import Page3 from "./Page3";
import Page4 from "./Page4";
import Page5 from "./Page5";

import logo from './logo.svg';
import './App.css';


function App() {
  
  return (
    <Router>
      {/* Menu de navegação */}
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/Page1" style={{ marginRight: "10px" }}>Page1</Link>
        <Link to="/Page2" style={{ marginRight: "10px" }}>Page2</Link>
        <Link to="/Page3" style={{ marginRight: "10px" }}>Page3</Link>
        <Link to="/Page4" style={{ marginRight: "10px" }}>Page4</Link>
        <Link to="/Page5" style={{ marginRight: "10px" }}>Page5</Link>
      </nav>

      {/* Rotas da aplicação */}
      <Routes>
        <Route path="/Page1" element={<Page1 />} />        {/* Página inicial */}
        <Route path="/Page2" element={<Page2 />} />
        <Route path="/Page3" element={<Page3 />} />
        <Route path="/Page4" element={<Page4 />} />
        <Route path="/Page5" element={<Page5 />} />
      </Routes>
    </Router>
  );
}

export default App;
