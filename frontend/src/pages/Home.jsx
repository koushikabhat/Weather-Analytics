import React from "react";
import { useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import axios from "axios";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try 
      {
        const res  = await axios.get("https://www.googleapis.com/oauth2/v3/userinfo",{
          headers: { Authorization: `Bearer ${tokenResponse.access_token}`},
        })
        
        if(res.status != 200)
        {
          return alert("Failed to fetch user info from Google");
        }

        if(res?.data)
        {
          const backendRes = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/login`,
          {
            name: res.data.name,
            email : res.data.email,
            picture : res.data.picture
          });

          //debug
          //  console.log("Backend login response:", backendRes.data); 



          if(!backendRes?.data?.success)
          {
            alert("Login failed on backend");
          }


          localStorage.setItem("user", JSON.stringify(backendRes?.data?.data.user));
          localStorage.setItem("token", backendRes.data?.token);
          navigate("/dashboard");
        }
        else{
          alert("No user data found from Google");
        }
      }
      catch (err)
      {
        console.error("Login failed:", err);
        alert("An error occurred during login");
      }
    },
    onError: (error) => console.log("Login Failed:", error),
  });

  const handleGetStarted = () => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/dashboard");
    } else {
      alert("Please sign in first  !!!");
    }
  };

  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">🌦️ Weather Analytics Dashboard</h1>
        <p className="home-subtitle">
          Explore real-time weather updates, forecasts, and trends across cities.
        </p>

        <div className="home-buttons">
          <button className="get-started-btn" onClick={handleGetStarted}>
            Get Started
          </button>

          <button className="google-login-btn" onClick={() => googleLogin()}>
            <img
              src="https://developers.google.com/identity/images/g-logo.png"
              alt="Google"
            />
            Sign in with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
