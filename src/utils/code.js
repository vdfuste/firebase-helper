const template = `try {
    const ref = doc(db, "myCollection", "docId");
    const snapshot = await getDoc(ref);
    
    if (!snapshot.exists()) {
        console.warn('"docId" not found on "myCollection"');
        return;
    }
    
    console.log(snapshot.data());
} catch (error) {
    console.error("Error fetching document.", error);
}`;

const commonKeywords = [
	["//.+"],					// Single-line comments
	["(\"|'|`).+?\\1"],			// Strings
	["\\b(\\d+(\\.\\d+)?)"],	// Numbers
];
const codeKeywords = [
	[// Default
		"console", "const", "let", "var",
		"true", "false", "null"
	],
	[// Control
		"async", "await", "if", "else",
		"try", "catch", "for", "while",
		"import", "export", "from",
		"default", "return", "$"
	],
	[// Imported functions
		"alert",
		"doc", "getDoc",
		"getFirestore"
	],
	// Methods
	["([\\s|\\.]\\w+)?\\(|\\)"],
];
const rulesKeywords = [
	["true", "false", "null"],			// Default
	["if", "service", "match", "allow"]	// Control
];

export const queryToText = query => {
	return template;
};

export const textToCode = text => {
	const patterns = new RegExp([commonKeywords, codeKeywords].flat(2).join("|"), "g");

	const replacer = result => {
		if(codeKeywords[0].includes(result))
			return `<span class="keyword">${result}</span>`;
		
		if(codeKeywords[1].includes(result))
			return `<span class="keyword control">${result}</span>`;
		
		if(codeKeywords[2].includes(result))
			return `<span class="keyword function">${result}</span>`;
		
		if(result.includes('(') || result.includes(')'))
			return `<span class="keyword function">${result}</span>`;
			
		if(parseInt(result) || parseFloat(result))
			return `<span class="variable number">${result}</span>`;
			
		if(result.includes("//"))
			return `<span class="comment">${result}</span>`;
			
		return `<span class="variable string">${result}</span>`;
	};
	
	return text.replace(patterns, replacer);
};

export const textToRules = text => {
	const patterns = new RegExp([commonKeywords, rulesKeywords].flat(2).join("|"), "g");

	const replacer = result => {
		if(rulesKeywords[0].includes(result))
			return `<span class="keyword">${result}</span>`;
		
		if(rulesKeywords[1].includes(result))
			return `<span class="keyword control">${result}</span>`;
			
		if(parseInt(result) || parseFloat(result))
			return `<span class="variable number">${result}</span>`;
			
		if(result.includes("//"))
			return `<span class="comment">${result}</span>`;
			
		return `<span class="variable string">${result}</span>`;
	};
	
	return text.replace(patterns, replacer);
};
