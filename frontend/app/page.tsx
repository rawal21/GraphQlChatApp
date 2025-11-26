"use client";
import { SendIcon } from "lucide-react";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@apollo/client/react";
import { LOGIN_MUTATION } from "./service/auth/mutaion";
import { useLogin } from "./hooks/authhook";
export default function Page() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState(""); // NEW field
  const [login, { loading }] = useLogin();

  const router = useRouter();

  const handleLogin = async () => {
    if (!username || !password) return alert("Please enter username & password");

    try {
      const res = await login({
        variables: { username, password },
      });

       if(!res.data) return null ;

      const data = res.data.login;
      console.log("the data ..." , data);

      // Store token
      localStorage.setItem("token", data.token);
      localStorage.setItem("senderId" , data.user.username)

      // Redirect to chat page
      router.push(`/userlist`);

    } catch (err: any) {
      console.log(err);
      alert(err.message || "Login failed");
    }
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gradient-to-br from-purple-100 to-blue-100 p-4">

      <div className="flex flex-col gap-4 p-6 border border-white/30 bg-white/40 backdrop-blur-xl 
      shadow-xl rounded-3xl w-[320px]">

        {/* Username Input */}
        <input
          className="px-4 py-3 rounded-xl bg-white/70 backdrop-blur-sm border border-white/40
          shadow-sm text-gray-700 placeholder-gray-500
          focus:ring-2 focus:ring-purple-500 focus:outline-none 
          focus:bg-white transition-all"
          placeholder="Enter username"
          value={username}
          name="username"
          onChange={(e) => setUsername(e.target.value)}
        />

        {/* Password Input */}
        <input
          type="password"
          className="px-4 py-3 rounded-xl bg-white/70 backdrop-blur-sm border border-white/40
          shadow-sm text-gray-700 placeholder-gray-500
          focus:ring-2 focus:ring-purple-500 focus:outline-none 
          focus:bg-white transition-all"
          placeholder="Enter password"
          value={password}
          name="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Login Button */}
        <button
          className="p-3 rounded-xl bg-purple-600 text-white shadow-md hover:bg-purple-700 
          active:scale-95 transition-all flex items-center justify-center gap-2"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
          <SendIcon size={18} />
        </button>
      <p className="text-sm text-muted-foreground w-full">
  Don’t have an account?{" "}
  <span
  onClick={()=> router.push("/register")}
    className=" w-full text-primary font-semibold cursor-pointer transition-all duration-300 hover:text-primary/80 
               relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 
               after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
  >
   SignUp
  </span>
</p>

      </div>
    </div>
  );
}
