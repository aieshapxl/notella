import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Login from "./Login";
import Register from "./Register";
import Notes from "./Notes";
import WelcomeSection from "../components/WelcomeSection";

const Home = () => {

  const [isLogin, setIsLogin] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  if (isAuthenticated) {
    return <Notes />
  }

  return (
    <div className="">
      {isLogin ? (
        <Login
          setIsLogin={setIsLogin}
          setIsAuthenticated={setIsAuthenticated}
        />
      ) : (
        <Register setIsLogin={setIsLogin} />
      )}

      {/* <main className="px-10 py-8">
        <WelcomeSection />
      </main> */}
    </div>
  );
};

export default Home;
