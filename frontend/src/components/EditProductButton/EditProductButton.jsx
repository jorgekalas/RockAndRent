// import "./EditProductButton.css";
// import Button from "react-bootstrap/Button";
// import { useState } from "react";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
// import Modal from "react-bootstrap/Modal";
// import EditProductForm from "../EditProductForm/EditProductForm";

// const EditProductButton = ({ product, onEdit }) => {
// 	const [showModal, setShowModal] = useState(false);
// 	const handleShowModal = () => {
// 		setShowModal(true)
// 	};
// 	const handleCloseModal = () => setShowModal(false);




// 	return (
// 		<div className="modal-edit-product-container">
// 			<div className="button-editar-container">
// 				<Button className="button-editar" onClick={handleShowModal}>
// 					<FontAwesomeIcon icon={faPenToSquare} />
// 				</Button>
// 			</div>

// 			<Modal show={showModal} onHide={handleCloseModal}>
// 				<Modal.Header closeButton>
// 					<Modal.Title>Editar Producto</Modal.Title>
// 				</Modal.Header>
// 				<Modal.Body>
// 					<EditProductForm  product={product} onEdit={onEdit}/>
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

// export default EditProductButton;
