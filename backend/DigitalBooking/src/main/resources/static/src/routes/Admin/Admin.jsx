// import AddProductButton from "../../components/AddProductButton/AddProductButton";
// import AdminProductsTable from "../../components/AdminProductsTable/AdminProductsTable";
// import BackHomeButton from "../../components/BackHomeButton/BackHomeButton";
import Admin2 from "../../components/Admin2/Admin2";
import "./Admin.css";

const Admin = () => {
	return (
		<div className="admin-container">
			<div className="nuevo-producto">
				<Admin2/>
				{/* <AddProductButton />
				<AdminProductsTable />
				<BackHomeButton/> */}
			</div>
		</div>
	);
};

export default Admin;
