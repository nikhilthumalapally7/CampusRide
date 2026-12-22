
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BusFront } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    login({
      name: email.split("@")[0],
      email,
      role,
    });

    if (role === "admin") {
  navigate("/admin");
} else {
  navigate("/dashboard");
}
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-16 bg-slate-50">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg border border-slate-100">

        <div className="flex justify-center mb-6">
          <div className="bg-blue-600 text-white p-3 rounded-xl">
            <BusFront size={30} />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-slate-900">
          Welcome Back
        </h1>

        <p className="text-center text-slate-500 mt-2">
          Login to your CampusRide account
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>

            <div>
  <label className="block text-sm font-medium mb-2">
    Login As
  </label>

  <select
    value={role}
    onChange={(e) => setRole(e.target.value)}
    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
  >
    <option value="student">Student</option>
    <option value="admin">Transport Admin</option>
  </select>
</div>
            <label className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-7">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-600 font-semibold">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
