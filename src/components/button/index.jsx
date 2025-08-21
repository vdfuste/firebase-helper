import parse from "class-parser";
import "./style.scss";

const Button = ({ children, onClick, style="", disabled=false }) => {
	const handleClick = event => {
		if(disabled) return;
		onClick(event);
	};
	
	return (
		<button
			className={parse("button", style)}
			onClick={handleClick}
			disabled={disabled}
		>
			{children}
		</button>
	);
};

export default Button;
