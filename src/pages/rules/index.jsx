import { useState } from "react";
import { FaRegCircleXmark } from "react-icons/fa6";
import "./style.scss";

import Button from "../../components/button";
import Card, { CardHeader } from "../../components/card";
import Code from "../../components/code";

import { mockFirestoreData as collections } from "../../utils/mockdata";

const conditionTemplate = {
	statement: "if true",
	actions: {
		get: false,
		list: false,
		create: false,
		update: false,
		delete: false,
	}
};

const ruleTemplate = {
	id: "Rule",
	collection: "",
	document: "",
	conditions: [{...conditionTemplate}],
};

const getRules = rules => {
	const parsedRules = rules.reduce((prev, rule) => {
		const col = rule.collection ? collections[rule.collection].id : "Meh_Col";
		const doc = rule.collection ? collections[rule.collection].documents[rule.document] : "Meh_Doc";
		
		return prev + (
			`    match /${col}/${doc} {\n` +
			"      allow read: if true;\n" +
			"    }\n"
		);
	}, "");

	return (
		"rules_version = '2';\n" +
		"service cloud.firestore {\n" +
		"  match /databases/{database}/documents {\n" +
		parsedRules +
		"  }\n" +
		"}"
	);
};

const Condition = ({ data, setCondition }) => {
	const [optionId, setOptionId] = useState(-1);

	const handleSetAction = (action, check) => {
		const condition = {...data};
		condition.actions[action] = check;

		setCondition(condition);
	};

	const handleSetStatement = () => {
		const condition = {...data};
		condition.statement = optionId;

		setCondition(condition);

		//console.log(data);
	};
	
	return (
		<div className="condition">			
			<span className="label">
				Allow
			</span>

			{/* <input
				type="text"
				placeholder="Field name" /> */}
			
			<div className="options">
				<label><input type="checkbox" />Read</label>
				<label><input type="checkbox" />Write</label>
				<label><input type="checkbox" />Create</label>
				<label><input type="checkbox" />Update</label>
				<label><input type="checkbox" />Delete</label>
			</div>

			<select>
				<option value="always">Always</option>
				<option value="auth">If is authenticated</option>
				<option value="user">If is an specific user</option>
			</select>

			<div className="remove">
				<FaRegCircleXmark />
			</div>
		</div>
	);
};

const Rule = ({ data, setRule }) => {
	const [collectionId, setCollectionId] = useState(-1);
	const [documentId, setDocumentId] = useState(-1);

	const handleSetDocument = () => {
		const rule = {...data};
		rule.collection = collectionId;
		rule.document = documentId;	

		setRule(rule);

		//console.log(data);
	};

	const handleAddCondition = () => {
		const rule = {...data};
		rule.conditions.push(conditionTemplate);

		setRule(rule);
	};

	const handleSetCondition = (index, condition) => {
		const rule = {...data};
		rule.conditions[index] = condition;

		setRule(rule);
	};

	const collectionsOptions = collections.map(col => col.id);
	let documentsOptions = ["Meh"];

	if(collectionId !== -1) {
		documentsOptions = collections[collectionId].documents.map(doc => doc.id);
		documentsOptions.push("Any");
	};

	return (
		<Card className="rule" active={active}>
			<CardHeader />
			<div className="row">
				{/* <DropDown
					options={collectionsOptions}
					optionId={collectionId}
					setOptionId={setCollectionId}
					placeholder="Select a Collection"
					onChange={() => setDocumentId(-1)} />
					
					<DropDown
					options={documentsOptions}
					optionId={documentId}
					setOptionId={setDocumentId}
					placeholder="Select a Document"
					onChange={handleSetDocument} /> */}
				<input
					type="text"
					placeholder="Collection*" />
				
				<input
					type="text"
					placeholder="Document ID (keep in blank to affect all of them)" />
			</div>
			<div className="row">
				<div className="conditions">
					{data.conditions.map((condition, index) =>
						<Condition
							data={condition}
							setCondition={data => handleSetCondition(index, data)}
							key={data.id + "_con_" + index} />
					)}
					<Button onClick={handleAddCondition}>
						+ Add condition
					</Button>
				</div>
			</div>
		</Card>
	);
};

const Rules = () => {
	const [rules, setRules] = useState([{...ruleTemplate}]);

	const handleAddRule = () => setRules([...rules, {...ruleTemplate}]);

	const handleSetRule = (index, rule) => {
		const _rules = JSON.parse(JSON.stringify(rules));
		_rules[index] = rule;

		setRules(_rules);
	};

	return (
		<div className="rules-page">
			<div className="content">
				<h1>Rules</h1>
				<div className="rules">
					{rules.map((rule, index) => 
						<Rule
							data={rule}
							setRule={data => handleSetRule(index, data)}
							key={"rule_" + index} />
					)}
				</div>
				<Button onClick={handleAddRule}>+ Add rule</Button>
			</div>
			<div className="result-code">
				<Code text={getRules(rules)} type="rules" expand />
			</div>
		</div>
	);
};

export default Rules;
