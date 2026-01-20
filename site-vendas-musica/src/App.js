import logo from './logo.svg';
import './App.css';
import Inicio from './Componentes/Inicio/Inicio';
import CadProdutos from './Componentes/CadProdutos/CadProdutos';
import NossosProdutos from './Componentes/NossosProdutos/NossosProdutos';
import MeusProdutos from './Componentes/MeusProdutos/MeusProdutos';
import Pagamento from './Componentes/Pagamento/Pagamento';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import EntreContato from './Componentes/EntreContato/EntreContato';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/cadastro-produtos" element={<CadProdutos />} />
          <Route path="/nossos-produtos" element={<NossosProdutos />} />
          <Route path="/meus-produtos" element={<MeusProdutos />} />
          <Route path="/pagamento" element={<Pagamento />} />
          <Route path="/entre-contato" element={<EntreContato />} />
        </Routes>
      </Router>
    
    </div>
  );
}

export default App;
