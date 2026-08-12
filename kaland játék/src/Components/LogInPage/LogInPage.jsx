import { useState } from "react";
import SignUpForm from "./SignUpForm";
import SignInForm from "./SignInForm";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthProvider";

const LogInPage = () => {
  const [selectedForm, setSelectedForm] = useState(null);
  const {user} = useAuth()
  return (
    <>
      <header className="welcomeHeader">
        <h1>Welcome to Death Labyrinth!</h1>
      </header>
      <div>
        <h2>Please Sign Up or Sign In!</h2>
        <div className="btnGroup">
          <button type="button" onClick={() => setSelectedForm("signup")}>
            Sign Up
          </button>
          <button type="button" onClick={() => setSelectedForm("signin")}>
            Sign In
          </button>
        </div>
        {selectedForm === "signup" && <SignUpForm />}
        {selectedForm === "signin" && <SignInForm />}
      </div>
    </>
  );
};

export default LogInPage;
