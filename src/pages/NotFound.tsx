import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4 text-center">
      <div className="text-[6rem] mb-2">🤷‍♀️</div>
      <h1 className="text-5xl font-extrabold text-gray-800 mb-2 tracking-tight">
        Page Not Found
      </h1>
      <p className="text-lg text-gray-500 mb-6">
        Oops! We couldn’t find{" "}
        <code className="bg-gray-100 px-2 py-1 rounded text-sm text-gray-700">
          {location.pathname}
        </code>
        . It might be under construction or just doesn't exist.
      </p>
      <a
        href="/"
        className="inline-block bg-gradient-to-r from-blue-600 to-green-500 text-white py-2 px-6 rounded-full shadow-lg hover:opacity-90 transition-all duration-200"
      >
        Back to Home
      </a>
    </div>
  );
};

export default NotFound;
