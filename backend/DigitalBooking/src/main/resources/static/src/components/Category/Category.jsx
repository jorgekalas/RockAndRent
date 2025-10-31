import "./Category.css";
import Card from "react-bootstrap/Card";
import { ProductsContext } from "../../utils/Context";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";

const Category = () => {
	const { products, categories } = useContext(ProductsContext);
	const navigate = useNavigate();

	return (
		<div className="categories-container">
			<h3>Buscar por tipo de instrumento</h3>

			<div className="categories-cards">
				{categories.map((category, index) => (
					<div className="mt-3" key={index}>
						<Card
							className="card-category"
							onClick={() => navigate(`/products/category/${category}`)}
						>
							<Card.Body>
								<Card.Title>{category}</Card.Title>
								<Card.Text>
									{
										products.filter((product) => product.category === category)
											.length
									}
									{""} instrumentos
								</Card.Text>
							</Card.Body>
						</Card>
					</div>
				))}
			</div>
		</div>
	);
};

export default Category;
