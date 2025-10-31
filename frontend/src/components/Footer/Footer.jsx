import "./Footer.css";
import logo from "../../assets/logo_header.png";
import FooterForm from "../FooterForm/FooterForm";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faFacebook,
	faInstagram,
	faTwitter,
	faPinterest,
	faYoutube,
} from "@fortawesome/free-brands-svg-icons";

const Footer = () => {
	return (
		<footer>
			<div className="logo-footer">
				<img src={logo} alt="Logo" />
				<p>©2023 - Todos los derechos reservados</p>
			</div>
			<FooterForm/>
			<div className="redes-sociales">
				<FontAwesomeIcon className="icon" icon={faFacebook} />
				<FontAwesomeIcon className="icon" icon={faInstagram} />
				<FontAwesomeIcon className="icon" icon={faTwitter} />
				<FontAwesomeIcon className="icon" icon={faPinterest} />
				<FontAwesomeIcon className="icon" icon={faYoutube} />
			</div>
		</footer>
	);
};

export default Footer;
