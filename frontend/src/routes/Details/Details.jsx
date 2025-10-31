import { useParams } from "react-router-dom";
import { ProductsContext } from "../../utils/Context";
import { useContext } from "react";
import NotFound from "../NotFound/NotFound";
import InstrumentDetailCard from "../../components/InstrumentDetailCard/InstrumentDetailCard";
import "./Details.css";

const Details = () => {
	const { products } = useContext(ProductsContext);
	let param = useParams();
	let idParam = parseInt(param.id);
	const isValidParam = () => {
		return idParam <= products.length;
	};

	return (
		<div className="details-container">
			{isValidParam() ? <InstrumentDetailCard /> : <NotFound />}
		</div>
	);
};
export default Details;
