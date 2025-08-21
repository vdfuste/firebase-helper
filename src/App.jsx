import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.scss";

import Navbar from "./components/navbar";
import Home from "./pages/home";
import QueryBuilder from "./pages/query";
import Rules from "./pages/rules";

const routes = [
	{
		url: "/",
		label: "Home",
		Page: Home,
	},
	{
		url: "/query-builder",
		label: "Query Builder",
		Page: QueryBuilder,
	},
	{
		url: "/rules",
		label: "Rules",
		Page: Rules,
	},
];

const App = () => {
	return (
		<BrowserRouter>
			<Navbar {...{routes}} />
			<main>
				<Routes>
					{routes.map(({ url, Page }) =>
						<Route path={url} element={<Page />} key={url} />
					)}
				</Routes>
			</main>
		</BrowserRouter>
	);
};

export default App;
