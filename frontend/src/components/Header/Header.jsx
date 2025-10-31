import "./Header.css";
import logo from "../../assets/logo_header.png";
import Button from "react-bootstrap/Button";
import Dropdown from "react-bootstrap/Dropdown";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

const Header = () => {
	return (
		<header>
			<div className="logo">
				<Link to="/home">
					<img src={logo} alt="Logo" />
					<p>Donde todo suena bien</p>
				</Link>
			</div>
			<div className="buttons">
				<Button className="button-crear-cuenta">Crear cuenta</Button>
				<Button className="button-iniciar-sesion">Iniciar sesión</Button>
				<Link to="/admin">
					<Button className="button-agregar-producto">Administrador</Button>
				</Link>
			</div>
			<div className="dropdown">
				<Dropdown>
					<Dropdown.Toggle className="dropdown-button">
						<FontAwesomeIcon icon={faBars} />
					</Dropdown.Toggle>
					<Dropdown.Menu>
						<Dropdown.Item href="#/action-1">Crear cuenta</Dropdown.Item>
						<Dropdown.Item href="#/action-2">Iniciar sesión</Dropdown.Item>
						<Link to="/admin" style={{ textDecoration: "none" }}>
							<Dropdown.Item href="#/action-2">Administrador</Dropdown.Item>
						</Link>
					</Dropdown.Menu>
				</Dropdown>
			</div>
		</header>
	);
};

export default Header;
