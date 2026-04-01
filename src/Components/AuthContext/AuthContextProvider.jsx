import { useState } from "react";
import { AuthContext } from "./AuthContext";
import { jwtDecode } from "jwt-decode";
export default function AuthContextProvider({ children }) {
  const [accessToken, setAccessToken] = useState(
    localStorage.getItem("accessToken"),
  );
  const [userInfo, setUserInfo] = useState(localStorage.getItem("userInfo"));
  const isAccessTokenExpired = () => {
    const decoded = jwtDecode(accessToken);
    return decoded.exp * 1000 < Date.now();
  };

  const loginContext = (data) => {
    localStorage.setItem("accessToken", data.accessToken);

    localStorage.setItem("userInfo", JSON.stringify(data.user));
    setAccessToken(data.accessToken);
    setUserInfo(JSON.stringify(data.user));
  };
  const getLoginInfo = () => {
    return {
      accessToken,
      userInfo: userInfo != "undefined" ? JSON.parse(userInfo) : "",
    };
  };
  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userInfo");
    setAccessToken(null);
    setUserInfo(null);
  };
  const IsloggedIn = () => {
    return userInfo !== null && accessToken !== null;
  };
  return (
    <>
      <AuthContext.Provider
        value={{
          getLoginInfo,
          loginContext,
          logout,
          IsloggedIn,
          isAccessTokenExpired,
        }}
      >
        {children}
      </AuthContext.Provider>
    </>
  );
}
