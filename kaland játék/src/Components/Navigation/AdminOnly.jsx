import { Navigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthProvider";

function AdminOnly(props) {
  const ADMIN_UID = "Ou1UihDQVsgUXKldnsYJcF3tBbj2";
  const {user} = useAuth();

  if (!user?.uid || user.uid !== ADMIN_UID) {
    return <Navigate to="/" />
  }

  return <>{props.children}</>;
}

export default AdminOnly;