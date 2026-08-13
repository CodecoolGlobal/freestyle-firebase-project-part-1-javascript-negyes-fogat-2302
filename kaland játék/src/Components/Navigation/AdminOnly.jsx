import { Navigate } from "react-router-dom";
import { useAuth } from "../../Context/AuthProvider";
import { useState } from "react";

function AdminOnly(props) {
  const {isAdmin} = useAuth()
  if (!isAdmin) {
    return <Navigate to="/" />
  }

  return <>{props.children}</>;
}

export default AdminOnly;