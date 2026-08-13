import { useState } from "react";
import SignUpForm from "./SignUpForm";
import SignInForm from "./SignInForm";
import { Link } from "react-router-dom";
import { useAuth } from "../../Context/AuthProvider";

const LogInPage = () => {
  const [selectedForm, setSelectedForm] = useState(null);
  const {user} = useAuth()
  return (
    <main className="login-page">
      <section className="login-panel">
        <header className="welcomeHeader">
          <p className="login-eyebrow">A kaland rád vár</p>
          <h1>Welcome to Death Labyrinth!</h1>
          <p className="login-intro">Please Sign Up or Sign In!</p>
        </header>
        <div className="login-actions">
          <div className="btnGroup">
            <button type="button" onClick={() => setSelectedForm("signup")}>
              Sign Up
            </button>
            <button type="button" onClick={() => setSelectedForm("signin")}>
              Sign In
            </button>
          </div>
          <Link to="/home" className="game-info-link">
            A játék világa
          </Link>
        </div>
        {selectedForm === "signup" && <SignUpForm />}
        {selectedForm === "signin" && <SignInForm />}
      </section>
    </main>
  );
};

export default LogInPage;
