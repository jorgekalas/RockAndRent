import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import "./InstrumentCard.css";

const InstrumentCard = ({ product }) => {
	if (!product) return;

	return (
		<div className="instrument-card-container" key={product.id}>
			<Link to={`/details/${product.id}`} className="link">
				<Card className="instrument-card">
					<Card.Img
						variant="top"
						src={product.image}
						alt={product.title}
						className="card-image"
					/>
					<Card.Body>
						<Card.Text>{product.title}</Card.Text>
						<Card.Title>${product.price}</Card.Title>
					</Card.Body>
				</Card>
			</Link>
		</div>
	);
};

export default InstrumentCard;
