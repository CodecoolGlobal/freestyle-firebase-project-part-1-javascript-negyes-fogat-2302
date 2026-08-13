import { useEffect } from "react";
import InputForm from "./InputForm";
import { useAuth } from "../../Context/AuthProvider";

const SignUpForm = () => {
  const { signUpWithCreds, error, reset } = useAuth();

  useEffect(() => {
    reset();
  }, [reset]);

  const handleSubmit = ({ email, password }) => {
    signUpWithCreds(email, password);
  };
  return (
    <>
      <h2>Sign Up!</h2>
      <InputForm onSubmit={handleSubmit} />
      {error ? <div className="error-box">{error}</div> : null}
    </>
  );
};

export default SignUpForm;
