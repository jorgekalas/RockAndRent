import { createContext, useEffect, useState } from "react";

const initialValue = { categories: [], products: [] };

export const ProductsContext = createContext(initialValue);

const ProductsContextProvider = ({ children }) => {
	const [products, setProducts] = useState([]);
	const [categories, setCategories] = useState([]);


	const getCategories = async () => {
		fetch("http://fakestoreapi.com/products/categories")
			.then((res) => res.json())
			.then((datos) => {
				setCategories(datos)
			});
	};




	const getProducts = async () => {
		fetch("http://fakestoreapi.com/products")
			.then((res) => res.json())
			.then((data) => setProducts(data));
	};





	useEffect(() => {
		getProducts();
		getCategories();
	}, []);

	// console.log(products);

	return (
		<ProductsContext.Provider
			value={{ products, setProducts, categories, getProducts }}
		>
			{children}
		</ProductsContext.Provider>
	);
};

export default ProductsContextProvider;
