import { Navigate } from "react-router-dom";

function Protected(props) {
  const user = null;

  if (!user) {
    return <Navigate to="/" />
  }

  return <>{props.children}</>;
}

export default Protected;