import { create } from "zustand";
import { persist } from "zustand/middleware";
import axiosInstance from "../lib/axios";
import toast from "react-hot-toast";

const useAuthStore = create(
  persist(
    (set) => ({
      authUser: null,
      isSigningUp: false,
      isLoggingIn: false,
      isCheckingAuth: true,

      checkAuth: async () => {
        try {
          const res = await axiosInstance.get("/api/auth/check");
          set({ authUser: res.data.user });
        } catch (error) {
          if (error.response?.status === 401) {
            set({ authUser: null });
          } else {
            console.error("Auth check failed:", error);
            set({ authUser: null });
          }
        } finally {
          set({ isCheckingAuth: false });
        }
      },

      signup: async (data) => {
        set({ isSigningUp: true });
        try {
          const res = await axiosInstance.post("/api/auth/signup", data);
          set({ authUser: res.data.data });
          localStorage.setItem("jwt", res.data.token);
          toast.success("Account created successfully!");
        } catch (error) {
          console.error("Signup error:", error.response?.data || error);
          toast.error(error.response?.data?.message || "Something went wrong!");
        } finally {
          set({ isSigningUp: false });
        }
      },

      login: async (data) => {
        set({ isLoggingIn: true });
        try {
          const res = await axiosInstance.post("/api/auth/login", data);
          set({ authUser: res.data.data });
          localStorage.setItem("jwt", res.data.token);
          toast.success("User logged in successfully!");
        } catch (error) {
          console.error("Login error:", error.response?.data || error);
          toast.error(error.response?.data?.message || "Something went wrong!");
        } finally {
          set({ isLoggingIn: false });
        }
      },

      logout: async () => {
        try {
          await axiosInstance.post("/api/auth/logout");
          set({ authUser: null });
          toast.success("User logged out successfully!");
        } catch (error) {
          console.error("Logout error:", error.response?.data || error);
          toast.error(error.response?.data?.message || "Something went wrong!");
        }
      },
    }),
    {
      name: "auth-storage",
      // partialize: (state) => ({ authUser: state.authUser }),
    },
  ),
);

export default useAuthStore;
