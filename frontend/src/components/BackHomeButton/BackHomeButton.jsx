import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
import './BackHomeButton.css'

const BackHomeButton = () => {
	const navigate = useNavigate();
	return (
		<Button className="back-home-button" onClick={() => navigate("/home")}>
			Volver
		</Button>
	);
};

export default BackHomeButton;
