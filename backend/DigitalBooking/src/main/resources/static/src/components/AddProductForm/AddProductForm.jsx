import "./AddProductForm.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import { useContext } from "react";
import { ProductsContext } from "../../utils/Context";

const AddProductForm = ({setAgregarProducto}) => {
	const { products, setProducts, categories } = useContext(ProductsContext);
	const [newProducts, setNewProducts] = useState([]);
	const [titleValidation, setTitleValidation] = useState(undefined);
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");
	const [price, setPrice] = useState("");
	const [category, setCategory] = useState("");
	const [image, setImage] = useState("");
	// const [lastProductId, setLastProductId] = useState(0);

	const [cerrarForm, setCerrarForm] = useState(false)
	const handleCerrarForm = () => {
		setCerrarForm(true)
		setAgregarProducto(false)
	}


	useEffect(() => {
		if (newProducts.length > 0) {
			setProducts([...products, ...newProducts]);
		}
	}, [newProducts]);

	const onChangeTitle = (event) => {
		setTitle(event.target.value);
	};

	const onChangeDescription = (event) => {
		setDescription(event.target.value);
	};

	const onChangePrice = (event) => {
		setPrice(event.target.value);
	};

	const onChangeCategory = (event) => {
		setCategory(event.target.value);
	};

	const onChangeImage = (event) => {
		setImage(event.target.value);
	};

	const validateTitle = (title) => {
		return !products.some((product) => product.title === title);
	};

	const onSubmitForm = async (event) => {
		event.preventDefault();
		resetFieldStates("");

		const validTitle = validateTitle(title);
		setTitleValidation(validTitle);

		if (validTitle) {
			try {
				const response = await axios.post("https://fakestoreapi.com/products", {
					title: title,
					price: price,
					description: description,
					image: image,
					category: category,
				});
				if (response.status === 200) {
					const newProduct = response.data;
					setNewProducts((prevProducts) => [
						...prevProducts,
						{ ...newProduct, id: products.length + newProducts.length + 1 },
					]);
					Swal.fire({
						text: "Producto agregado con éxito!",
						icon: "success",
					});
					event.target.reset();
					resetFieldStates();
					console.log(products);
				} else {
					throw new Error("Error al agregar el producto");
				}
			} catch (error) {
				Swal.fire({
					text: "Error al agregar el producto - " + error.message,
					icon: "error",
				});
			}
		}
	};

	const resetFieldStates = () => {
		setTitle("");
		setDescription("");
		setPrice("");
		setCategory("");
		setImage("");
	};

	return (

		<div className={cerrarForm? "cerrar-form": "form-add-product-container"} >
			<Form onSubmit={onSubmitForm} className="form-add-product">
				<h3 className="mb-4">Datos del nuevo producto</h3>

				{/* <Form.Group className="mb-3 input">
					<Form.Control
						type="number"
						placeholder="Id"
						onChange={onChangeId}
						required
					/>
				</Form.Group> */}

				<Form.Group className="mb-3 input">
					<Form.Control
						type="text"
						placeholder="Título"
						onChange={onChangeTitle}
						required
					/>
					{titleValidation === false ? (
						<div className="divError">El producto ingresado ya existe</div>
					) : null}
				</Form.Group>

				<Form.Group className="mb-3 input">
					<Form.Control
						type="text"
						placeholder="Descripción"
						onChange={onChangeDescription}
						required
					/>
				</Form.Group>

				<Form.Group className="mb-3 input">
					<Form.Control
						type="number"
						placeholder="Precio"
						onChange={onChangePrice}
						required
					/>
				</Form.Group>

				{/* <Form.Group className="mb-3 input">
					<Form.Control
						type="number"
						placeholder="Stock"
						onChange={onChangeStock}
						required
					/>
				</Form.Group> */}

				<Form.Group className="mb-3 input">
					<Form.Select onChange={onChangeCategory} required>
						<option defaultValue>Selecciona la categoría</option>
						{categories.map((category, index) => {
							return (
								<option value={category} key={index}>
									{category}
								</option>
							);
						})}
					</Form.Select>
				</Form.Group>

				<Form.Group className="mb-3 input">
					<Form.Control
						type="text"
						placeholder="URL imagen"
						onChange={onChangeImage}
						required
					/>
				</Form.Group>

				<Button type="submit" className="button-agregar">
					Agregar producto
				</Button>
				<Button className="btn-cerrar" onClick={handleCerrarForm}>Cerrar</Button>
			</Form>
		</div>
		);
	};

export default AddProductForm;
