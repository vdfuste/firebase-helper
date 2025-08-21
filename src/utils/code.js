const keywords = ["const", "let", "var", "null"];
const keywordsControl = ["async", "await", "if", "else", "try", "catch", "for", "while", "import", "export", "from", "return"];

export const queryToText = query => {
	
};

export const textToCode = text => {
	const patterns = new RegExp([

	].join("|"), "g");

	const replacer = () => {
		
	};
	
	return text.replace(patterns, replacer);
};
