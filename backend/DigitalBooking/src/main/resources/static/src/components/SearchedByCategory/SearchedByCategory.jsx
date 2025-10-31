import { useParams } from "react-router-dom";
import InstrumentCard from "../InstrumentCard/InstrumentCard";
import { ProductsContext } from "../../utils/Context";
import { useContext, useState } from "react";
import BackHomeButton from "../BackHomeButton/BackHomeButton";
import { Pagination } from "react-bootstrap";
import "./SearchedByCategory.css";

const SearchedByCategory = () => {
	const params = useParams();
	const { products } = useContext(ProductsContext);
	const categoryName = params.name;
	const filteredProducts = products.filter(
		(product) => product.category === categoryName
	);

	const [currentPage, setCurrentPage] = useState(1);
	const productsPerPage = 10;
	const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

	const handlePageChange = (page) => {
		setCurrentPage(page);
	};

	const indexOfLastProduct = currentPage * productsPerPage;
	const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
	const currentProducts = filteredProducts.slice(
		indexOfFirstProduct,
		indexOfLastProduct
	);

	return (
		<div className="searched-container">
			<h3>{categoryName}</h3>
			<div className="searched-cards">
				{currentProducts.map((product) => (
					<InstrumentCard key={product.id} product={product} />
				))}
			</div>
			<Pagination>
				<Pagination.Prev
					disabled={currentPage === 1}
					onClick={() => handlePageChange(currentPage - 1)}
				/>
				{Array.from({ length: totalPages }, (_, index) => (
					<Pagination.Item
						key={index + 1}
						active={index + 1 === currentPage}
						onClick={() => handlePageChange(index + 1)}
					>
						{index + 1}
					</Pagination.Item>
				))}
				<Pagination.Next
					disabled={currentPage === totalPages}
					onClick={() => handlePageChange(currentPage + 1)}
				/>
			</Pagination>
			<BackHomeButton />
		</div>
	);
};

export default SearchedByCategory;
