import { useContext } from "react";
import { AuthContext } from "../AuthContext/AuthContext";
import { Navigate } from "react-router-dom";

export default function AuthintactedRoute({ children }) {
  const { IsloggedIn } = useContext(AuthContext);
  if (IsloggedIn()) {
    return children;
  }
  return <Navigate to="/login" />;
}
