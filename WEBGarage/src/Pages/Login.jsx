import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { FaLock, FaLockOpen } from "react-icons/fa";
import LoginImg from "../Components/Images/login.svg";
import Loading from "../Components/Loading/Loading";
import { logIn } from "../redux/actions/actions";
const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const BASEURL = import.meta.env.VITE_REACT_APP_BASEURL;

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault(); // Prevent form submission
      handleClick();
    }
  };

  const handleClick = async () => {
    if (email === "") {
      alert("Please enter email");
      emailInputRef.current.focus();
      return;
    }
    if (password === "") {
      alert("Please enter password");
      passwordInputRef.current.focus();
      return;
    }

    setIsLoading(true);
    try {
      const response = await axios.post(`${BASEURL}/login`, {
        email: email,
        password: password,
        MODULENAME: "ECOMMERCE",
      });
      console.log(response);

      if (response.data.message) {
        setServerError(response.data.message);
        dispatch(logIn([]));
        setIsLoading(false);
      } else {
        setIsLoading(false);
        navigate("/Dashboard");
        console.log(response);
        dispatch(logIn(response.data));
        window.sessionStorage.setItem(
          "auth-token",
          response.data.authenticationToken
        );
        window.sessionStorage.setItem(
          "session-token",
          response.data.sclientSecret
        );
      }
    } catch (error) {
      console.log(error);
      if (error.response) {
        setServerError(error.response.data.message);
      } else {
        setServerError(
          "No response from server or unmatched email or password"
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  return (
    <div className="lg:flex  min-h-[100vh]">
      <div className="md:block lg:w-[50%] bg-cover bg-center">
        <img src={LoginImg} alt="Login" className="lg:h-full h-[50%] w-auto" />
      </div>
      <div className="flex flex-col justify-center items-center w-full md:w-1/2 bg-white py-8 px-8 lg:px-[150px]">
        <div className="w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-6">Login</h1>
          {serverError && (
            <div className="text-red-500 text-center  font-semibold">
              {serverError}
            </div>
          )}
          <main className="space-y-6">
            <div>
              <label
                htmlFor="email"
                className="block font-medium text-gray-700"
              >
                Email
              </label>
              <div className="mt-1">
                <input
                  type="email"
                  id="email"
                  ref={emailInputRef}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="abc@example.com"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="password"
                className="block font-medium text-gray-700"
              >
                Password
              </label>
              <div className="mt-1 relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  ref={passwordInputRef}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="block w-full h-10 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={handleTogglePassword}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm leading-5"
                >
                  {showPassword ? <FaLockOpen /> : <FaLock />}
                </button>
              </div>
            </div>
            <div className="flex justify-between underline cursor-pointer text-[12px] font-semibold">
              <p>Forgot Password ?</p>
              <p>Get Help ?</p>
            </div>
            <div>
              <button
                onClick={handleClick}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Login
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
