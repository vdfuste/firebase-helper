import { Link } from "react-router-dom";
import "./style.scss";

const Navbar = ({ routes }) => {
	return (
		<aside className="navbar">
			<header>
				<h1>Firebase Helper</h1>
			</header>
			<nav>
				{routes.map(({ url, label }) =>
					<Link to={url} key={url}>{label}</Link>
				)}
			</nav>
		</aside>
	);
};

export default Navbar;
