import { createContext, useReducer, useContext, useEffect } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import { authReducer, initialAuthState } from "../Hook/Authreducer";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [state, dispatch] = useReducer(authReducer, initialAuthState);
  const apiUrl = import.meta.env.VITE_API_URL;

  const axiosInstance = axios.create({
    baseURL: apiUrl,
    headers: { "Content-Type": "application/json" },
  });
  
  const login = async (email, password) => {
    dispatch({ type: "LOGIN_START" });
    try {
      const { data } = await axiosInstance.post("/user/login", {
        email,
        password,
      });
      console.log("logged responce", data.payload);
      if (data) {
        Cookies.set("token", data.payload.accessToken, {
          expires: 7,
          secure: true,
        });
        Cookies.set("user", JSON.stringify(data.payload.user), { expires: 7 });

        dispatch({
          type: "LOGIN_SUCCESS",
          payload: { token: data.payload.accessToken, user: data.payload.user },
        });
      } else {
        throw new Error(data.message || "Invalid Credentials");
      }
    } catch (error) {
      const message = error.message || "Login failed";
      dispatch({ type: "LOGIN_FAILURE", payload: message });
    }
  };

  const logout = () => {
    Cookies.remove("token");
    Cookies.remove("user");
    dispatch({ type: "LOGOUT" });
  };

  useEffect(() => {
    const token = Cookies.get("token");
    const user = Cookies.get("user");
    if (token && user) {
      dispatch({
        type: "LOGIN_SUCCESS",
        payload: { token, user: JSON.parse(user) },
      });
    }
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
