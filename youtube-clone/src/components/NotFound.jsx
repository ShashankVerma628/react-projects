import { Link } from "react-router-dom";
import { Message } from "./";
import { usePageTitle } from "../utils/usePageTitle";

const NotFound = ({ title = "This page doesn’t exist", children }) => {
  usePageTitle(title);

  return (
    <div className="page-message">
      <Message title={title} action={<Link to="/">Go to new videos</Link>}>
        {children || "The address may be mistyped, or the page has moved."}
      </Message>
    </div>
  );
};

export default NotFound;
