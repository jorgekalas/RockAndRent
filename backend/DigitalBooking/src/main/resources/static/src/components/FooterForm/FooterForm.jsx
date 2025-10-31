import "./FooterForm.css";
import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

const FooterForm = () => {
	const [suggestion, setSuggestion] = useState("");
	const handleSubmit = (event) => {
		event.preventDefault();
		console.log(suggestion);
	};

	const handleChange = (event) => {
		setSuggestion(event.target.value);
	};

	return (
		<div className="footer-form-container">
			<Form onSubmit={handleSubmit} className="footer-form">
				<Form.Group className="footer-form-control">
					<Form.Label className="footer-form-label">Dejanos tu sugerencia <FontAwesomeIcon icon={faEnvelope} className="envelope"/></Form.Label>
					<Form.Control
						as="textarea"
						rows={3}
						name="suggestion"
						value={suggestion}
						onChange={handleChange}
						className="footer-form-textarea"
						required
					></Form.Control>
				</Form.Group>
				<Button type="submit" className="footer-form-button">
					Enviar
				</Button>
			</Form>
		</div>
	);
};

export default FooterForm;
