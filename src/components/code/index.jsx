import parse from "class-parser";
import "./style.scss";

import { textToCode } from "../../utils/code";

const Code = ({ text, expand=false }) => {
	return (
		<div className={parse("code", { expand })}>
			<pre>
				<code dangerouslySetInnerHTML={{ __html: textToCode(text) }} />
			</pre>
		</div>
	);
};

export default Code;
