import "./App.css";
import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useEffect } from "react";


function App() {
	const location = useLocation();
	const navigate = useNavigate();

	useEffect(() => {
		location.pathname === "/" && navigate("/home");
	}, []);

	return (
		<div className="App">
			<Header />
			<main>
				<Outlet />
			</main>
			<Footer />
		</div>
	);
}

export default App;
