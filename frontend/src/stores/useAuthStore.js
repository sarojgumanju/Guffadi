import { create } from "zustand";

const useAuthStore = create((set, get) => ({
    authUser: {name: "Saroj Gumanju", _id:123},
    isLoggedIn: false,

    login: () => {
        console.log("We just login");
        set({isLoggedIn: true});
    }
}));

export default useAuthStore;
