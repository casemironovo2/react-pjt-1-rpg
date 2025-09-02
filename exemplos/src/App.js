import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Page1 from "./Page1";
import Page2 from "./Page2";
import Page3 from "./Page3";
import Page4 from "./Page4";
import Page5 from "./Page5";

import logo from './logo.svg';
import './App.css';
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";


function App() {
  
  return (
    <Router>
      {/* Menu de navegação */}
      <Navbar /> {/* Barra de Navegação fica fora, é carregado como componente para ficar mais organizado */}

      {/* Rotas da aplicação */}
      <Routes>
        <Route path="/Page1" element={<Page1 />} />        {/* Página inicial */}
        <Route path="/Page2" element={<Page2 />} />
        <Route path="/Page3" element={<Page3 />} />
        <Route path="/Page4" element={<Page4 />} />
        <Route path="/Page5" element={<Page5 />} />
      </Routes>
      <Footer /> {/* Rodapé fica fora, é carregado como componente para ficar mais organizado */}
    </Router>
  );
}

export default App;
