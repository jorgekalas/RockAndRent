// import Form from "react-bootstrap/Form";
// import Button from "react-bootstrap/Button";
// import { useState } from "react";
// import { useContext } from "react";
// import { ProductsContext } from "../../utils/Context";
// import axios from "axios";
// import "./EditProductForm.css"

// const EditProductForm = ({ product, onEdit }) => {

// 	const { categories } = useContext(ProductsContext);

//   const [id, setId] = useState(product.id)
// 	const [title, setTitle] = useState(product.title);
// 	const [description, setDescription] = useState(product.description);
// 	const [price, setPrice] = useState(product.price);
// 	// const [stock, setStock] = useState(product.stock);
// 	const [category, setCategory] = useState(product.category);
// 	const [image, setImage] = useState(product.image);


// 	const handleId = (event) => {
// 		setId(event.target.value);
// 	};

// 	const handleTitleChange = (event) => {
// 		setTitle(event.target.value);
// 	};

// 	const handleDescriptionChange = (event) => {
// 		setDescription(event.target.value);
// 	};

// 	const handlePriceChange = (event) => {
// 		setPrice(event.target.value);
// 	};

// 	// const handleStockChange = (event) => {
// 	// 	setStock(event.target.value);
// 	// };

// 	const handleCategoryChange = (event) => {
// 		setCategory(event.target.value);
// 	};

// 	const handleImageChange = (event) => {
// 		setImage(event.target.value);
// 	};

// 	const handleSubmit = async (event) => {
// 		event.preventDefault();

    

// 		const editedProduct = {
// 			...product,
//       id: id,
// 			title: title,
// 			description: description,
// 			price: price,
// 			// stock: stock,
// 			category: category,
// 			image: image,
// 		};
// 		onEdit(editedProduct);


    
// 	const resetFieldStates = () => {
//     setId("")
// 		setTitle("");
// 		setDescription("");
// 		setPrice("");
// 		setCategory("");
// 		setImage("");
// 	};


//     //Desarrollar lógica de PUT

//     try {
//       const response = await axios.put(`https://fakestoreapi.com/products/${product.id}`, {
//         id: editedProduct.id,
//         title: editedProduct.title,
//         price: editedProduct.price,
//         description: editedProduct.description,
//         image: editedProduct.image,
//         category: editedProduct.category,
//       });
//       if (response.status === 200) {
//         Swal.fire({
//           text: "Producto editado con éxito!",
//           icon: "success",
//         });
//         // event.target.reset();
//         // resetFieldStates();
//       } else {
//         throw new Error("Error al agregar el producto");
//       }
//     } catch (error) {
//       Swal.fire({
//         text: "Error al agregar el producto - " + error.message,
//         icon: "error",
//       });
//     }

    


// 	};

// 	return (
// 		<Form onSubmit={handleSubmit} className="form-edit-container">
//       <Form.Label className="label">Id: {product.id}</Form.Label>
//       {/* <Form.Group>
// 				<Form.Control
//           className="mb-3"
// 					type="number"
// 					value={id}
// 					onChange={handleId}
// 					placeholder="Id"
// 				/>
// 			</Form.Group> */}
// 			<Form.Group>
//       <Form.Label className="label">Título</Form.Label>
// 				<Form.Control
//           className="mb-3"
// 					type="text"
// 					value={title}
// 					onChange={handleTitleChange}
// 					placeholder="Título"
// 				/>
// 			</Form.Group>
// 			<Form.Group>
//       <Form.Label className="label">Descripción</Form.Label>
// 				<Form.Control
//         className="mb-3"
// 					as="textarea"
// 					rows={3}
// 					value={description}
// 					onChange={handleDescriptionChange}
// 					placeholder="Descripción"
// 				/>
// 			</Form.Group>
// 			<Form.Group controlId="formPrice">
//       <Form.Label className="label">Precio</Form.Label>
// 				<Form.Control
//         className="mb-3"
// 					type="number"
// 					value={price}
// 					onChange={handlePriceChange}
// 					placeholder="Precio"
// 				/>
// 			</Form.Group>
// 			{/* <Form.Group controlId="formStock">
//           <Form.Control type="number" value={stock} onChange={handleStockChange} placeholder="Stock"/>
//         </Form.Group> */}
// 			<Form.Group className="mb-3 input">
//       <Form.Label className="label">Categoría</Form.Label>
// 				<Form.Select onChange={handleCategoryChange}>
// 					<option defaultValue disabled>Selecciona la categoría</option>
// 					{categories.map((category, index) => {
// 						return (
// 							<option value={category} key={index}>
// 								{category}
// 							</option>
// 						);
// 					})}
// 				</Form.Select>
// 			</Form.Group>

//       <Form.Group controlId="formImage">
//       <Form.Label className="label">Imagen URL</Form.Label>
// 				<Form.Control
// 					type="text"
// 					value={image}
// 					onChange={handleImageChange}
// 					placeholder="Imagen URL"
// 				/>
// 			</Form.Group>
// 			<Button className="guardar-button" type="submit">
// 				Guardar cambios
// 			</Button>
// 		</Form>
// 	);
// };

// export default EditProductForm;
