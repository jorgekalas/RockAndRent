// import AddProductForm from "../AddProductForm/AddProductForm";
// import { useState } from "react";
// import Button from "react-bootstrap/Button";
// import Modal from "react-bootstrap/Modal";

// import "./AddProductButton.css";

// const AddProductButton = () => {
// 	const [showModal, setShowModal] = useState(false);
// 	const handleCloseModal = () => setShowModal(false);
// 	const handleShowModal = () => setShowModal(true);

// 	return (
// 		<div className="modal-add-product-container">
// 			<div className="button-agregar-container">
// 				<Button onClick={handleShowModal} className="button-agregar-producto">
// 					Agregar Producto
// 				</Button>
// 			</div>

// 			<Modal show={showModal} onHide={handleCloseModal}>
// 				<Modal.Header closeButton>
// 					<Modal.Title>Agregar Producto</Modal.Title>
// 				</Modal.Header>
// 				<Modal.Body>
// 					<AddProductForm />
// 				</Modal.Body>
// 				<Modal.Footer>
// 					<Button variant="secondary" onClick={handleCloseModal}>
// 						Cerrar
// 					</Button>
// 				</Modal.Footer>
// 			</Modal>
// 		</div>
// 	);
// };

// export default AddProductButton;
