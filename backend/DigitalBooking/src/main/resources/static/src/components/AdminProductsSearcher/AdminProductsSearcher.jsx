import "./AdminProductsSearcher.css";
import { useEffect, useState } from "react";
import { ProductsContext } from "../../utils/Context";
import { useContext } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Table from "react-bootstrap/Table";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

const AdminProductsSearcher = () => {
	const { products, setProducts } = useContext(ProductsContext);
	const [searchValue, setSearchValue] = useState("");
	const [searchResults, setSearchResults] = useState([]);
	const [hoveredRow, setHoveredRow] = useState(null);

	//Hover UI
	const handleRowHover = (index) => {
		setHoveredRow(index);
	};

	//Handle search

	const handleSearch = (event) => {
		setSearchValue(event.target.value);
		const filteredProducts = products.filter((product) =>
			product.title.toLowerCase().includes(event.target.value.toLowerCase())
		);
		setSearchResults(filteredProducts);
	};

	//Lógica para delete

	const handleRemove = (productId) => {
		const updatedProducts = products.filter(
			(product) => product.id !== productId
		);
		setProducts(updatedProducts);
		setSearchResults((prevSearchResults) =>
			prevSearchResults.filter((product) => product.id !== productId)
		);
		Swal.fire({
			text: "Producto eliminado con éxito!",
			icon: "success",
		});
	};

	//Lógica para edit

	// const handleEdit = (productId) => {
	// 	// const handleEditProduct = (editedProduct) => {
	// 	const updatedProducts = products.map((product) => {
	// 		return product.id === productId ? product.productId : product; //VER!!
	// 	});
	// 	setProducts(updatedProducts);
	// 	// };
	// };

	return (
		<div>
			<Form className="admin-buscar-button-form">
				<Form.Group className="admin-buscar-button">
					<Form.Control
                    className="admin-input-searcher"
						type="text"
						placeholder="Buscar producto"
						value={searchValue}
						onChange={handleSearch}
					/>
				</Form.Group>
			</Form>
			{searchResults.length > 0 ? (
                <div className="table-container">
				<Table striped bordered hover responsive>
					<thead>
						<tr>
							<th>Id</th>
							<th>Title</th>
							{/* <th>Edit</th> */}
							<th>Remove</th>
						</tr>
					</thead>
					<tbody>
						{searchResults.map((product, index) => (
							<tr
								key={product.id}
								className={index === hoveredRow ? "hovered-row" : ""}
								onMouseEnter={() => handleRowHover(index)}
								onMouseLeave={() => handleRowHover(null)}
							>
								<td>{product.id}</td>
								<td>{product.title}</td>
								{/* <td>
									<Button
										className="button-editar"
										onClick={() => handleEdit(product.id)}
									>
										<FontAwesomeIcon icon={faPenToSquare} />
									</Button>
								</td> */}
								<td>
									<Button
										className="button-eliminar"
										onClick={() => handleRemove(product.id)}
									>
										<FontAwesomeIcon icon={faTrash} />
									</Button>
								</td>
							</tr>
						))}
					</tbody>
				</Table>
                </div>
			) : (
				<p></p>
			)}
		</div>
	);
};

export default AdminProductsSearcher;
