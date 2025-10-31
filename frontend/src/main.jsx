import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import "./index.css";
import Home from "./routes/Home/Home";
import Details from "./routes/Details/Details";
import NotFound from "./routes/NotFound/NotFound";
import "bootstrap/dist/css/bootstrap.min.css";
import ProductsContextProvider from "./utils/Context";
import SearchedByCategory from "./components/SearchedByCategory/SearchedByCategory";
import Admin from "./routes/Admin/Admin";

ReactDOM.createRoot(document.getElementById("root")).render(
	<BrowserRouter>
		<ProductsContextProvider>
			<Routes>
				<Route path="/" element={<App />}>
					<Route path="/home" element={<Home />} />
					<Route path="/details/:id" element={<Details />} />
					<Route
						path="/products/category/:name"
						element={<SearchedByCategory />}
					/>
					<Route path="/admin" element={<Admin />} />
					<Route path="*" element={<NotFound />} />
				</Route>
			</Routes>
		</ProductsContextProvider>
	</BrowserRouter>
);
