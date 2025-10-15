import { useState } from "react";
import { useCart } from "../../context/CartContext/CartContext";
import { NavLink } from "react-router-dom";
import "./Nav.css";

function Nav() {
  const { cart } = useCart();
  const [menuAbierto, setMenuAbierto] = useState(false);

  //Alternar el menú en móvil
  const toggleMenu = () => {
    setMenuAbierto(!menuAbierto);
  };

  //Cerrar el menú al hacer clic en el link
  const handleLinkClick = () => {
    setMenuAbierto(false);
  };

  return (
    <nav className="nav">
      <div className="nav-inner">
        {/* 🔹 Logo + Texto juntos */}
        <div className="nav-logo">
        <img 
          src="/img/logoDanaNeon.png" 
          alt="Logo Dana Neon" 
          className="nav-logo-img" 
        />
        <span className="nav-logo-text"></span>
        </div>

        {/* Botón Hamburguesa => hace que los links se corran a la izq*/}
        {/* <div className="nav-toggle" onClick={toggleMenu}>
          <span className={`bar ${menuAbierto ? "open" : ""}`}></span>
          <span className={`bar ${menuAbierto ? "open" : ""}`}></span>
          <span className={`bar ${menuAbierto ? "open" : ""}`}></span>
        </div> */}

        {/* 🔹 Links de navegación */}
        <ul className={`nav-links ${menuAbierto ? "show" : ""}`}>
          <li>
            <NavLink 
              to="/" 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              onClick={handleLinkClick}
            >
            Inicio
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/productos" 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              onClick={handleLinkClick}
            >
            Productos
            </NavLink>
          </li>
          <li>
            <NavLink 
              to="/contacto" 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              onClick={handleLinkClick}
            >
            Contacto
            </NavLink>
          </li>
        </ul>

          {/* 🔹 Carrito */}
        <p className="nav-cart">Carrito: {cart.length}</p>
      </div>
    </nav>
  );
}

export default Nav;