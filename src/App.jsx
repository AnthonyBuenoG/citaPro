
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Inicio from './pages/Inicio';
import Citas from './pages/Citas';
import Calendario from './pages/Calendario';
import Historial from './pages/Historial';

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <main className="contenido">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/citas" element={<Citas />} />
          <Route path="/calendario" element={<Calendario />} />
          <Route path="/historial" element={<Historial />} />
        </Routes>
      </main>

    </BrowserRouter>
  );
}

export default App;
