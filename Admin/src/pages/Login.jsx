import React, { useContext, useState } from "react";
import { assets } from "../assets/assets.js";
import { AdminContext } from "../context/AdminContext.jsx";
import axios from "axios";
import { toast } from "react-toastify";
import { DoctorContext } from "../context/DoctorContext.jsx";

const Login = () => {
  const [state, setState] = useState("Admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { setAToken, backendUrl } = useContext(AdminContext);

const {setDToken} = useContext(DoctorContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (state === "Admin") {
        const { data } = await axios.post(backendUrl + "/api/admin/login", {
          email,
          password,
        })
        if (data.success) {
          localStorage.setItem("aToken", data.token);
          setAToken(data.token);
        } else {
          toast.error(data.message);
        }
      } else {
        const { data } = await axios.post(backendUrl + "/api/doctor/login", {
          email,
          password,
        })
        if (data.success) {
          localStorage.setItem("dToken", data.token);
          setDToken(data.token);
          console.log(data.token);
          
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#5f6FFF]/10 to-[#5f6FFF]/20 p-6"
    >
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md border border-gray-100">
        <p className="text-3xl font-bold text-gray-900 text-center mb-8">
          <span className="text-[#5f6FFF]">{state}</span> Login
        </p>
        <div className="mb-6">
          <p className="text-sm font-semibold text-gray-700 mb-2">Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            type="email"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#5f6FFF] focus:border-transparent outline-none transition-all"
          />
        </div>
        <div className="mb-8">
          <p className="text-sm font-semibold text-gray-700 mb-2">Password</p>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            type="password"
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#5f6FFF] focus:border-transparent outline-none transition-all"
          />
        </div>
        <button className="w-full bg-[#5f6FFF] text-white py-3 rounded-xl font-semibold text-lg hover:bg-[#4a5de8] transition-all duration-300 mb-4">
          Login
        </button>
        {state === "Admin" ? (
          <p className="text-center text-gray-600 mt-4">
            Doctor Login?{" "}
            <span
              onClick={() => setState("Doctor")}
              className="text-[#5f6FFF] cursor-pointer font-semibold hover:underline"
            >
              Click here
            </span>
          </p>
        ) : (
          <p className="text-center text-gray-600 mt-4">
            Admin Login?{" "}
            <span
              onClick={() => setState("Admin")}
              className="text-[#5f6FFF] cursor-pointer font-semibold hover:underline"
            >
              Click here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
