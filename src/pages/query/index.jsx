import { useState } from "react";
import { FaRegCircleXmark } from "react-icons/fa6";
import "./style.scss";

import Button from "../../components/button";
import Code from "../../components/code";
import Card, { CardHeader } from "../../components/card";

const tipCode = `// Remember to initialize the Firestore Database first.
const db = getFirestore(app);

// Import this functions.
import { doc, getDoc } from "firebase/firestore";`;

const tipCodeFormatted = `<span class="comment">// Remember to initialize the Firestore Database first.</span>
<span class="keyword">const</span> db = <span class="keyword function">getFirestore</span>(app);

<span class="comment">// Import this functions.</span>
<span class="keyword control">import</span> { doc, getDoc } <span class="keyword control">from</span> <span class="variable string">"firebase/firestore"</span>;`;

const mockCode = `try {
    const ref = doc(db, "myCollection", "docId");
    const snapshot = await getDoc(ref);
    
    if (snapshot.exists()) {
        setData(snapshot.data());
    } else {
        setData(null);
        alert("No document found");
    }
} catch (error) {
    console.error(error);
    alert("Error fetching document");
}`;

const mockCodeFormatted = `<span class="keyword control">try</span> {
    <span class="keyword">const</span> ref = <span class="keyword function">doc</span>(db, <span class="variable string">"myCollection"</span>, <span class="variable string">"docId"}"</span>);
    <span class="keyword">const</span> snapshot = <span class="keyword control">await</span> <span class="keyword function">getDoc</span>(ref);
    
    <span class="keyword control">if</span> (snapshot.<span class="keyword function">exists</span>()) {
        <span class="keyword function">setData</span>(snapshot.<span class="keyword function">data</span>());
    } <span class="keyword control">else</span> {
        <span class="keyword function">setData</span>(<span class="keyword">null</span>);
        <span class="keyword function">alert</span>(<span class="variable string">"No document found"</span>);
    }
} <span class="keyword control">catch</span> (error) {
    <span class="keyword">console</span>.<span class="keyword function">error</span>(error);
    <span class="keyword function">alert</span>(<span class="variable string">"Error fetching document"</span>);
}`;

const conditionTemplate = {
	field: "",
	comparision: "",
	value: ""
};

const queryTemplate = {
	header: {
		title: ""
	},
	path: {
		collection: "",
		docId: ""
	},
	conditions: [],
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
	const { header, path, conditions, orderBy, limit, fields, stop } = data;
	const { collection, docId } = path;

	const addCondition = () => {
		const newConditions = JSON.parse(JSON.stringify(conditions));
		newConditions.push({...conditionTemplate});

		setData(newConditions, [index], "conditions");
	};

	const updateData = (value, path, element) => {
		setData(value, [index, path], element);
	};
	
	return (
		<Card className="query">
			<CardHeader>
				<input
					className="title"
					type="text"
					placeholder="My query"
					value={header.title}
					onChange={event => updateData(event.target.value, "header", "title")} />
			</CardHeader>
			<div className="row">
				<input
					type="text"
					value={collection}
					placeholder="Collection*"
					onChange={event => updateData(event.target.value, "path", "collection")}
					autoFocus />
				<input
					type="text"
					value={docId}
					placeholder="Document ID (keep in blank to fetch more than one)"
					onChange={event => updateData(event.target.value, "path", "docId")} />
			</div>
			<div className="active">
				{!docId && <>
					<div className="row">
						<div className="conditions">
							{conditions.map((con, index) => <Condition  index={index} key={index} />)}
							<Button onClick={addCondition}>
							+ Add condition
							</Button>
						</div>
					</div>
					<div className="row">
						<label>
							<input
								type="checkbox"
								checked={orderBy.checked}
								onChange={event => updateData(event.target.checked, "orderBy", "checked")} />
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
								onChange={event => updateData(event.target.checked, "limit", "checked")} />
							<span>Limit</span>
							<input
								type="number"
								value={limit.value}
								onChange={event => updateData(event.target.value, "limit", "value")}
								disabled={!limit.checked} />
						</label>
					</div>
				</>}
				{/* <div className="row">
					<label>
						<input
							type="checkbox"
							checked={fields.checked}
							onChange={event => updateData(event.target.checked, "fields", "checked")} />
						<input
							type="text"
							value={fields.value}
							placeholder="Add the fields you want to return. I.e: field1, field2, etc."
							onChange={event => updateData(event.target.checked, "fields", "value")}
							disabled={!fields.checked} />
					</label>
				</div> */}
				{!isLast && <div className="row">
					<label>
						<input
							type="checkbox"
							checked={stop.checked}
							onChange={event => updateData(event.target.checked, "stop", "checked")} />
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
				<Code text={tipCodeFormatted} />
				<Code text={mockCode} expand />
			</div>
		</div>
	);
};

export default QueryBuilder;
