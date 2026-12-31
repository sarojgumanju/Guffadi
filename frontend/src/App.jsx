import { Navigate, Route, Routes } from "react-router";
import {Toaster} from "react-hot-toast";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import useAuthStore from "./stores/useAuthStore";
import { useEffect } from "react";
import PageLoader from "./components/PageLoader";
import ChatPage from "./pages/ChatPage";

function App() {
  const { authUser, isCheckingAuth, checkAuth } = useAuthStore();
  
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (isCheckingAuth) return <PageLoader />;

  return (
    <div className="min-h-screen bg-slate-900 relative flex items-center justify-center p-4 overflow-hidden">
      <Routes>
        <Route
          path="/"
          element={authUser ? <ChatPage /> : <Navigate to={"/signup"} />}
          
        />
        <Route
          path="/login"
          element={!authUser ? <LoginPage /> : <Navigate to={"/"} />}
          
        />
        <Route
          path="/signup"
          element={!authUser ? <SignUpPage /> : <Navigate to={"/"} />}
          
        />
      </Routes>

      <Toaster position="top-center" reverseOrder={false} duration="6000"/>
    </div>
  );
}

export default App;
