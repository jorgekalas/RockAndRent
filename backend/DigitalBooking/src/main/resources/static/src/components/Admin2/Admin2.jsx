import "./Admin2.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useState } from "react";
import AddProductForm from "../AddProductForm/AddProductForm";
import AdminProductsSearcher from "../AdminProductsSearcher/AdminProductsSearcher";

const Admin2 = () => {
	const [agregarProducto, setAgregarProducto] = useState(false);

	const onClickAgregarProducto = () => {
		setAgregarProducto(true);
	};


	return (
		<div>
			<div className="admin-options-container">
			<Button
					className="admin-agregar-button"
					onClick={() => onClickAgregarProducto()}
				>
					Agregar Producto
				</Button>
				<div className="div-searcher">
					{!agregarProducto && <AdminProductsSearcher />}
				</div>
				
			</div>
			<div className="admin-formularios">
				{/* {buscarProducto && <div>BUSCADOR DE PRODUCTOS</div>} */}
				{agregarProducto && (
					<AddProductForm setAgregarProducto={setAgregarProducto} />
				)}
			</div>
		</div>
	);
};

export default Admin2;
