import { useContext } from "react";
import { AuthContext } from "../AuthContext/AuthContext";
import { Navigate } from "react-router-dom";

export default function UnAuthintactedRoute({ children }) {
  const { IsloggedIn } = useContext(AuthContext);
  if (IsloggedIn()) {
    return <Navigate to="/" />;
  }
  return children;
}
