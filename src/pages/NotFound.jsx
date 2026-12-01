import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-xl mx-auto">
        <p className="section-label mb-3">Error 404</p>
        <h1 className="font-editorial text-7xl sm:text-8xl font-semibold theme-text mb-4">
          404
        </h1>
        <h2 className="font-editorial text-2xl sm:text-3xl font-medium theme-text mb-3">
          Page Not Found
        </h2>
        <p className="theme-text-muted mb-8 text-base">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/" className="btn-primary text-sm">
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
