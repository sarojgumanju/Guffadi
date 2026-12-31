import { LockOpenIcon, MailIcon, MessageCircleIcon, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import useAuthStore from "../stores/useAuthStore";
import { LoaderIcon } from "react-hot-toast";
import { Link } from "react-router";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const { login, isLoggingIn } = useAuthStore();
  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData);
  };
  return (
    <div className="relative   w-full max-w-6xl h-160 md:h-200  flex items-center justify-self-center">
      <div className="w-full  flex flex-col md:flex-row ">
        {/* left column */}
        <div className="md:w-1/2 p-8 flex items-center justify-center md:border-r border-slate-600/30">
          <div className="w-full max-w-md ">
            {/* heading */}
            <div className="text-center mb-8 ">
              <MessageCircleIcon className="w-12 h-12 mx-auto text-white mb-4" />
              <h2 className="text-2xl font-bold text-white mb-2">
                Welcome Back!
              </h2>
              <p className="text-slate-400">Login to your Account</p>
            </div>

            {/* Signup Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* ------------------- Email ---------------------- */}
              <div>
                <label className="auth-input-label">Email</label>
                <div className="relative">
                  <MailIcon className="auth-input-icon" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="input"
                    placeholder="johndoe@gmail.com"
                  />
                </div>
              </div>

              {/* ------------------- Password ---------------------- */}
              <div>
                <label className="auth-input-label">Password</label>
                <div className="relative">
                  <LockOpenIcon className="auth-input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    className="input"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute top-3 text-slate-400 right-3 cursor-pointer "
                  >
                    {showPassword ? (
                      <Eye className="size-4" />
                    ) : (
                      <EyeOff className="size-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* -------------------- Submit button --------------- */}
              <div className="flex items-center justify-center ">
                {isLoggingIn ? (
                  <LoaderIcon className=" animate-spin text-center" />
                ) : (
                  <button
                    className="auth-btn"
                    type="submit"
                    disabled={isLoggingIn}
                  >
                    Login
                  </button>
                )}
              </div>
            </form>

            <div className="mt-6 text-center">
              <Link to="/signup" className="auth-link">
                Don't have an account? Signup
              </Link>
            </div>
          </div>
        </div>

        {/* right column */}
        <div className="hidden md:w-1/2 md:flex items-center justify-center p-6 bg-gradient-to-bl from-slate-800/20 to-transparent">
          <div>
            <img
              src="/images/login.png"
              alt="signup"
              className="w-full h-auto object-contain"
            />
            <div className="mt-6 text-center">
              <h3 className="text-xl font-medium text-cyan-400">
                Connect to Us.
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
