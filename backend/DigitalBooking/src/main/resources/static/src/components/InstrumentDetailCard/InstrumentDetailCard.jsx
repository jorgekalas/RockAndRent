import Card from "react-bootstrap/Card";
import { useState, useEffect } from "react";
import { ProductsContext } from "../../utils/Context";
import { useContext } from "react";
import { useParams } from "react-router-dom";
import "./InstrumentDetailCard.css";
import BackHomeButton from "../BackHomeButton/BackHomeButton";

const InstrumentDetailCard = () => {
	const [product, setProduct] = useState([]);
	const { products } = useContext(ProductsContext);
	const params = useParams();
	const idParam = parseInt(params.id);
	const productFiltered = products.filter((product) => product.id === idParam);

	useEffect(() => {
		setProduct(productFiltered[0]);
	}, [params]);

	console.log(product);

	return (
		product && (
			<div className="detail-card-container">
				<Card className="detail-card">
					<Card.Title className="detail-title">{product.title}</Card.Title>
					<Card.Body className="detail-card">
						<Card.Img
							variant="top"
							src={product.image}
							alt={product.title}
							className="card-detail-image"
						/>
						<Card.Text className="mt-2">Categoría: {product.category}</Card.Text>
						<Card.Text className="precio">Precio: ${product.price}</Card.Text>
						<Card.Text>{product.description}</Card.Text>
					</Card.Body>
				</Card>
				<div className="button-back">
					<BackHomeButton />
				</div>
			</div>
		)
	);
};

export default InstrumentDetailCard;
