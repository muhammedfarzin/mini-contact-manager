import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    user && (
      <nav className="bg-white shadow-md">
        <div className="container flex items-center justify-between p-4 mx-auto max-w-7xl">
          <h1 className="text-xl font-bold text-blue-600">Contact Manager</h1>
          <div className="flex items-center space-x-4">
            <span className="hidden sm:block">Welcome, {user.name}</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>
    )
  );
};

export default Navbar;
