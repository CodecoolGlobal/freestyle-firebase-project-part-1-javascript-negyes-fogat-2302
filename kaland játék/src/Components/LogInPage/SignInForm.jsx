import { useEffect } from "react";
import InputForm from "./InputForm";
import { useAuth } from "../../Context/AuthProvider";
import { useNavigate } from "react-router-dom";

const SignInForm = () => {
  const { signInWithCreds, error, reset } = useAuth();
  useEffect(() => {
    reset();
  }, [reset]);

  const handleSubmit = ({ email, password }) => {
    signInWithCreds(email, password);
  };
  return (
    <>
      <h2>Sign In!</h2>
      <InputForm onSubmit={handleSubmit} />
      {error ? <div className="error-box">{error}</div> : null}
    </>
  );
};

export default SignInForm;
