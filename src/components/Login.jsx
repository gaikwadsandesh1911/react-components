import { useState } from "react";

export default function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // error state
  const [errors, setErrors] = useState({});

  // validate form
  function formValidation() {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
    // returns true or false
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!formValidation()) {
      return;
    }

    alert(`Welcome: ${email}`);
    setEmail("");
    setPassword("");
  }


  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <form
        className="border rounded-lg max-w-md w-full p-4"
        onSubmit={handleSubmit}
      >
        {/* heading */}
        <div className="text-center">
          <h1 className="text-2xl">Welcome back</h1>
          <p>Sign in to your account</p>
        </div>
        {/* email */}
        <div className="my-5">
          <label htmlFor="" className="block">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            name="email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="border rounded-lg px-4 py-1 w-full outline-none"
          />
          {errors.email && (
            <p className="text-sm text-red-600">Invalid email</p>
          )}
        </div>
        <div className="mb-5">
          <label htmlFor="" className="block">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="border rounded-lg px-4 py-1 w-full outline-none"
            />
            <button type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          {errors.password && (
            <p className="text-sm text-red-600">Invalid password</p>
          )}
        </div>
        <div className="mb-5">
          <button className="border rounded-lg w-full py-2 bg-blue-500 text-white">
            Login
          </button>
        </div>
      </form>
    </div>
  );
}
