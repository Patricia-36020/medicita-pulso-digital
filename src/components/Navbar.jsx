import { Link } from "react-router-dom";
import { Menu, CalendarPlus } from "lucide-react";
import Logo from "./Logo";
import { formatoFecha, hoyISO } from "../services/fechas";

function Navbar({ onMenu }) {
  return (
    <header className="navbar">
      <button className="menu-btn" onClick={onMenu} aria-label="Abrir menú"><Menu /></button>
      <Link to="/" className="navbar-logo"><Logo /></Link>
      <p className="navbar-fecha">{formatoFecha(hoyISO())}</p>
      <Link to="/agendar" className="btn btn-primary btn-sm navbar-btn"><CalendarPlus size={16} /> <span>Nueva cita</span></Link>
    </header>
  );
}

export default Navbar;
