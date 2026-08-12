import { Navigate } from "react-router-dom";

function GuestOnly(props) {
  const user = null;

  if (user) {
    return <Navigate to="/" />
  }

  return <>{props.children}</>;
}

export default GuestOnly;