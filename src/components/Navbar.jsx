import { NavLink, useNavigate } from "react-router-dom";

const Navbar = ({ cart, user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="h-14 border-b border-gray-200 flex items-center justify-between px-12">
      <h1 className="italic text-3xl">logo</h1>
      <div className="flex items-center space-x-12">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/categories">Categories</NavLink>
        <NavLink to="/cart">
          Cart
          {cart && cart.length > 0 && (
            <span className="ml-1 bg-orange-600 text-white text-xs font-bold px-1.5 rounded-full">
              {cart.length}
            </span>
          )}
        </NavLink>
        {user ? (
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-sm">Hi, {user.firstName}</span>
            <button
              onClick={handleLogout}
              className="text-sm text-red-500 font-semibold"
            >
              Logout
            </button>
          </div>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
