import { FaCircleXmark, FaGrip } from "react-icons/fa6";
import "./style.scss";
import parse from "class-parser";

export const CardHeader = ({ children }) => {
	return (
		<div className="header">
			<FaGrip />
			{children}
			<FaCircleXmark />
		</div>
	);
};

const Card = ({ className, children, active=false }) => {
	return (
		<div className={parse("card", className, { active })} tabIndex={0}>
			{children}
		</div>
	);
};

export default Card;
