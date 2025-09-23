import parse from "class-parser";
import "./style.scss";

import { textToCode, textToRules } from "../../utils/code";

const Code = ({ text, type="code", expand=false }) => {
	return (
		<div className={parse("code", { expand })}>
			<pre>
				<code dangerouslySetInnerHTML={{
					__html: (type == "code" ? textToCode : textToRules)(text)
				}} />
			</pre>
		</div>
	);
};

export default Code;
