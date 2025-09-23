import { useState } from "react";
import { FaRegCircleXmark } from "react-icons/fa6";
import "./style.scss";

import { queryToText } from "../../utils/code";
import Button from "../../components/button";
import Code from "../../components/code";
import Card, { CardHeader } from "../../components/card";

const tipCode = `// Remember to initialize the Firestore Database first.
const db = getFirestore(app);

// Import this functions.
import { doc, getDoc } from "firebase/firestore";`;

const conditionTemplate = {
	field: "",
	comparision: "",
	value: ""
};

const queryTemplate = {
	config: {
		title: "",
		active: true
	},
	path: {
		collection: "",
		docId: ""
	},
	conditions: [
		{...conditionTemplate}
	],
	orderBy: {
		value: "asc",
		checked: false
	},
	limit: {
		value: 10,
		checked: false
	},
	fields: {
		value: "",
		checked: false
	},
	stop: {
		checked: true
	}
};

const Condition = ({ field, comparision, value, index }) => {
	return (
		<div className="condition">
			<span className="label">
				{index > 0 ? "And" : "Where"}
			</span>
			
			<input
				type="text"
				placeholder="Field name"
				value={field} />
			
			<select>
				<option value="equal">==</option>
				<option value="not-equal">!=</option>
				<option value="less-than">{"<"}</option>
				<option value="less-equal">{"<="}</option>
				<option value="great-than">{">"}</option>
				<option value="great-equal">{">="}</option>
				<option value="in">in</option>
				<option value="not-in">not in</option>
				<option value="array-has">array has</option>
				<option value="array-has-any">array has any</option>
			</select>

			<select>
				<option value="string">String</option>
				<option value="number">Number</option>
				<option value="bool">Boolean</option>
				<option value="null">Null</option>
			</select>

			<input
				type="text"
				placeholder="Value"
				value={value} />
			
			<div className="remove">
				<FaRegCircleXmark />
			</div>
		</div>
	);
};

const Query = ({ data, setData, index, isLast=false }) => {
	const { config, path, conditions, orderBy, limit, fields, stop } = data;
	const { collection, docId } = path;

	const handleAddCondition = () => {
		const newConditions = JSON.parse(JSON.stringify(conditions));
		newConditions.push({...conditionTemplate});

		setData(newConditions, [index], "conditions");
	};

	const handleUpdateData = (value, path, element) => {
		setData(value, [index, path], element);
	};
	
	return (
		<Card className="query" active={config.active}>
			<CardHeader>
				<input
					className="title"
					type="text"
					placeholder="My query"
					value={config.title}
					onChange={event => handleUpdateData(event.target.value, "config", "title")} />
			</CardHeader>
			<div className="row">
				<input
					type="text"
					value={collection}
					placeholder="Collection*"
					onChange={event => handleUpdateData(event.target.value, "path", "collection")}
					autoFocus />
				<input
					type="text"
					value={docId}
					placeholder="Document ID (keep in blank to fetch more than one)"
					onChange={event => handleUpdateData(event.target.value, "path", "docId")} />
			</div>
			<div className="active">
				{!docId && <>
					<div className="row">
						<div className="conditions">
							{conditions.map((con, index) => <Condition  index={index} key={index} />)}
							<Button onClick={handleAddCondition}>
							+ Add condition
							</Button>
						</div>
					</div>
					<div className="row">
						<label>
							<input
								type="checkbox"
								checked={orderBy.checked}
								onChange={event => handleUpdateData(event.target.checked, "orderBy", "checked")} />
							<span>Order By</span>
							<select disabled={!orderBy.checked}>
								<option value="asc">Ascending</option>
								<option value="desc">Descending</option>
							</select>
						</label>
						<label>
							<input
								type="checkbox"
								checked={limit.checked}
								onChange={event => handleUpdateData(event.target.checked, "limit", "checked")} />
							<span>Limit</span>
							<input
								type="number"
								value={limit.value}
								onChange={event => handleUpdateData(event.target.value, "limit", "value")}
								disabled={!limit.checked} />
						</label>
					</div>
				</>}
				{/* <div className="row">
					<label>
						<input
							type="checkbox"
							checked={fields.checked}
							onChange={event => handleUpdateData(event.target.checked, "fields", "checked")} />
						<input
							type="text"
							value={fields.value}
							placeholder="Add the fields you want to return. I.e: field1, field2, etc."
							onChange={event => handleUpdateData(event.target.checked, "fields", "value")}
							disabled={!fields.checked} />
					</label>
				</div> */}
				{!isLast && <div className="row">
					<label>
						<input
							type="checkbox"
							checked={stop.checked}
							onChange={event => handleUpdateData(event.target.checked, "stop", "checked")} />
						<span>Stop the query if there's an error.</span>
					</label>
				</div>}
			</div>
		</Card>
	);
};

const QueryBuilder = () => {
	const [queries, setQueries] = useState([
		JSON.parse(JSON.stringify(queryTemplate))
	]);

	const addQuery = () => {
		setQueries([
			...JSON.parse(JSON.stringify(queries)),
			JSON.parse(JSON.stringify(queryTemplate))
		]);
	};

	const setData = (value, path, element) => {
		setQueries(prev => {
			const newQueries = JSON.parse(JSON.stringify(prev));
			const target = path.reduce((current, key) => current[key], newQueries);
			target[element] = value;

			return newQueries;
		});
	};

	const lastColIndex = queries.length - 1;
	const lastCol = queries[lastColIndex].path.collection;

	return (
		<div className="query-builder">
			<div className="content">
				<h1>Query Builder</h1>
				<div className="queries">
					{queries.map((query, index) =>
						<Query
							data={query}
							setData={setData}
							index={index}
							isLast={index === lastColIndex}
							key={index} />
					)}
				</div>
				<Button
					onClick={addQuery}
					style="fill"
					disabled={!lastCol || lastColIndex > 3}
				>
					+ Add query
					{lastColIndex > 1 ? " (consider to do it in another way)" : ""}
				</Button>
			</div>
			<div className="result-code">
				<Code text={tipCode} />
				<Code text={queryToText(queries)} expand />
			</div>
		</div>
	);
};

export default QueryBuilder;
