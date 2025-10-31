import { createContext, useEffect, useState } from "react";
import axios from "axios";

const initialValue = { categories: [], products: [] };

export const ProductsContext = createContext(initialValue);

//CORS

const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
	app.use(
		"/api",
		createProxyMiddleware({
			target: "http://localhost:8819",
			changeOrigin: true,
		})
	);
};

const express = require("express");
const app = express();

app.use(function (req, res, next) {
	res.header("Access-Control-Allow-Origin", "*");
	res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE");
	res.header(
		"Access-Control-Allow-Headers",
		"Origin, X-Requested-With, Content-Type, Accept"
	);
	next();
});

// Rest of your server code

app.listen(8819, () => {
	console.log("Server is running on port 8819");
});

//

const ProductsContextProvider = ({ children }) => {
	const [products, setProducts] = useState([]);
	const [categories, setCategories] = useState([]);

	const getProducts = async () => {
		fetch("https://fakestoreapi.com/products")
			.then((res) => res.json())
			.then((data) => setProducts(data));
	};

	const getCategories = async () => {
		try {
			const response = await axios.get("http://localhost:8819/categories");
			const data = response.data;
			console.log(data);
			setCategories(data);
		} catch (error) {
			console.error("Error fetching categories:", error);
		}
	};

	useEffect(() => {
		getProducts();
		getCategories();
	}, []);

	console.log(products);

	return (
		<ProductsContext.Provider
			value={{ products, setProducts, categories, getProducts }}
		>
			{children}
		</ProductsContext.Provider>
	);
};

export default ProductsContextProvider;
