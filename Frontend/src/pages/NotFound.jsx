
import { Link } from "react-router-dom";
import "../styles/Common.css";

const NotFound = () => {
  return (
    <main className="not-found">
      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Sorry, the page you are looking for doesn't exist
        or may have been moved.
      </p>

      <Link to="/" className="btn btn-primary">
        Back to Home
      </Link>
    </main>
  );
};

export default NotFound;
