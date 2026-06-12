import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = ({ setUser }) => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      const { data } = await axios.post("https://dummyjson.com/users/add", {
        firstName,
        lastName,
        username,
        password,
      });
      setUser(data);
      navigate("/");
    } catch (err) {
      setError("Registration failed, please try again");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col gap-4 w-96 p-8 border border-gray-200 rounded-xl shadow">
        <h1 className="text-2xl font-bold text-center">Register</h1>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-sm">First Name</label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 outline-none"
            placeholder="Enter your first name"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-sm">Last Name</label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 outline-none"
            placeholder="Enter your last name"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-sm">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 outline-none"
            placeholder="Choose a username"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-sm">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 outline-none"
            placeholder="Choose a password"
          />
        </div>

        <button
          onClick={handleRegister}
          className="bg-orange-600 text-white py-2 rounded-lg font-semibold hover:opacity-75 transition"
        >
          Register
        </button>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <a href="/login" className="text-orange-600 font-semibold">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;