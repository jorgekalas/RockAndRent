// import { ProductsContext } from "../../utils/Context";
// import { useContext, useState } from "react";
// import Table from "react-bootstrap/Table";
// import "./AdminProductsTable.css";
// import Swal from "sweetalert2";
// import EditProductButton from "../EditProductButton/EditProductButton";
// import DeleteProductButton from "../DeleteProductButton/DeleteProductButton";

// const AdminProductsTable = () => {
// 	const { products, setProducts } = useContext(ProductsContext);
// 	const [hoveredRow, setHoveredRow] = useState(null);

// 	//Hover UI
// 	const handleRowHover = (index) => {
// 		setHoveredRow(index);
// 	};

// 	//Delete Logic
// 	const onDeleteProduct = (productId) => {
// 		const updatedProducts = products.filter(
// 			(product) => product.id !== productId
// 		);
// 		setProducts(updatedProducts);
// 		Swal.fire({
// 			text: "Producto eliminado con éxito!",
// 			icon: "success",
// 		});
// 	};

// 	//Edit Logic

// 	const handleEditProduct = (editedProduct) => {
// 		const updatedProducts = products.map((product) => {
// 			return product.id === editedProduct.id? editedProduct: product
// 		});
// 		setProducts(updatedProducts);
// 	};



// 	return (
// 		<div className="table-container">
// 			<Table striped bordered hover responsive>
// 				<thead>
// 					<tr>
// 						<th>#</th>
// 						<th>Título</th>
// 						<th>Descripción</th>
// 						<th>Precio</th>
// 						{/* <th>Stock</th> */}
// 						<th>Categoría</th>
// 						<th>Imagen URL</th>
// 						<th>Editar</th>
// 						<th>Eliminar</th>
// 					</tr>
// 				</thead>
// 				<tbody>
// 					{products.map((product, index) => (
// 						<tr
// 							key={product.id}
// 							className={index === hoveredRow ? "hovered-row" : ""}
// 							onMouseEnter={() => handleRowHover(index)}
// 							onMouseLeave={() => handleRowHover(null)}
// 						>
// 							<td>{product.id}</td>
// 							<td>{product.title}</td>
// 							<td>{product.description}</td>
// 							<td>{product.price}</td>
// 							{/* <td>{product.stock}</td> */}
// 							<td>{product.category}</td>
// 							<td>{product.image}</td>
// 							<td>
// 								<EditProductButton
// 								product={product}
// 								onEdit={handleEditProduct}
// 								/>
// 							</td>
// 							<td>
// 								<DeleteProductButton
// 									productId={product.id}
// 									onDelete={onDeleteProduct}
// 								/>
// 							</td>
// 						</tr>
// 					))}
// 				</tbody>
// 			</Table>
// 		</div>
// 	);
// };

// export default AdminProductsTable;
