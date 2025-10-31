import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import "./Searcher.css";

const Searcher = () => {
	return (
		<div className="searcher">
			<h2>Buscar instrumentos musicales</h2>
			<Form>
				<div className="form">
					<Form.Group className="input-select">
						<select className="form-select">
							<option defaultValue>¿Qué tipo de instrumento buscas?</option>
							<option value="1">One</option>
							<option value="2">Two</option>
							<option value="3">Three</option>
							<option value="4">One</option>
							<option value="5">Two</option>
							<option value="6">Three</option>
						</select>
					</Form.Group>

					<Form.Group className="input-date">
						<Form.Control
							type="date"
							placeholder="¿En qué fecha deseas reservarlo?"
						/>
					</Form.Group>

					<Button type="submit" className="searcher-button">
						Buscar
					</Button>
				</div>
			</Form>
		</div>
	);
};

export default Searcher;
