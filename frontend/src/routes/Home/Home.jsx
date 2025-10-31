import "./Home.css";
import { useState, useEffect } from "react";
import Spinner from "../../components/Spinner/Spinner";
import Searcher from "../../components/Searcher/Searcher";
import Category from "../../components/Category/Category";
import Recommendations from "../../components/Recommendations/Recommendations";

const Home = () => {
	const [showSpinner, setShowSpinner] = useState(true);

	useEffect(() => {
		setTimeout(() => {
			setShowSpinner(false);
		}, 2000);
	}, []);


	return (
		<section className="home">
			{showSpinner ? (
				<Spinner />
			) : (
				<div className="home-container">
					<Searcher />
					<Category />
					<Recommendations />
				</div>
			)}
		</section>
	);
};

export default Home;
