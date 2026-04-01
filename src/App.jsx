import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Home from "./Components/Home/Home";
import Layout from "./Components/Layout/Layout";
import Register from "./Components/Register/Register";
import NotFound from "./Components/NotFound/NotFound";
import Login from "./Components/Login/Login";
import Profile from "./Components/Profile/Profile";
import Posts from "./Components/Posts/Posts";
import AuthContextProvider from "./Components/AuthContext/AuthContextProvider";
import AuthintactedRoute from "./Components/AuthintactedRoute/AuthintactedRoute";
import UnAuthintactedRoute from "./Components/AuthintactedRoute/UnAuthintactedRoute";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const AppRouter = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      {
        index: true,
        element: (
          <AuthintactedRoute>
            <Posts />
          </AuthintactedRoute>
        ),
      },
      {
        path: "/profile",
        element: (
          <AuthintactedRoute>
            <Home />
          </AuthintactedRoute>
        ),
      },
      {
        path: "/profile-data",
        element: (
          <AuthintactedRoute>
            <Profile />
          </AuthintactedRoute>
        ),
      },
      {
        path: "/posts",
        element: (
          <AuthintactedRoute>
            <Posts />
          </AuthintactedRoute>
        ),
      },
      {
        path: "/login",
        element: (
          <UnAuthintactedRoute>
            <Login />
          </UnAuthintactedRoute>
        ),
      },
      {
        path: "/register",
        element: (
          <UnAuthintactedRoute>
            <Register />
          </UnAuthintactedRoute>
        ),
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
const queryClient = new QueryClient();
function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <AuthContextProvider>
          <RouterProvider router={AppRouter}></RouterProvider>
        </AuthContextProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;
