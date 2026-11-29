
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-logo">
        <h2>CitaPro</h2>
        <span>Sistema de Gestión de Citas</span>
      </div>

      <div className="navbar-links">
        <NavLink to="/" end>
          Inicio
        </NavLink>

        <NavLink to="/citas">
          Citas
        </NavLink>

        <NavLink to="/calendario">
          Calendario
        </NavLink>
        
        <NavLink to="/historial">
          Historial
        </NavLink>
      </div>

      <div className="navbar-user">
        <span>Administrador</span>
        <div className="user-avatar">A</div>
      </div>
      


    </nav>
  );
}

export default Navbar;
