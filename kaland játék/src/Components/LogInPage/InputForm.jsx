import { useState } from "react";

const InputForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const changeHandler = (setter) => (e) => {
    setter(e.currentTarget.value);
  };

  return (
    <>
      <div>
        <label>Email:</label>
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          required
          onChange={changeHandler(setEmail)}
        />
      </div>
      <div>
        <label>Password:</label>
        <input
          id="password"
          name="password"
          type="password"
          value={password}
          required
          onChange={changeHandler(setPassword)}
        />
      </div>
      <button>Submit</button>
    </>
  );
};

export default InputForm;
