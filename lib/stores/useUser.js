import { create } from "zustand";

import {persist, createJSONStorage } from "zustand/middleware";

export const useUserStore = create(persist((set, get) => ({
  user: {
    id: "",
    name: "",
    email: "",
    role: "",
    avatar: "",
    created_at: "",
    updated_at: "",
  },
  isOnline: "Online" | "Offline" | "Connecting",
  tempAvatar: "",
  loading: false,
  loadingAvatar:false,
  companyComponentsAccess: {},
  setLoading: (loading) => set({ loading }),
  setUser: (user) => set({ user }),
  getUser: () => get().user,
  updateUser: (user) => set({ user: { ...get().user, ...user } }),
  updateAvatar: (avatar) => set({ user: { ...get().user, avatar } }),
  getAvatar: () => {
    return localStorage.getItem("tempAvatar") ||  localStorage.getItem("avatar");
  },
  setTempAvatar: (avatar) => {
    set({ tempAvatar: avatar });
    localStorage.setItem("tempAvatar", avatar);
  },
  getTempAvatar: () => localStorage.getItem("tempAvatar"),
  clearTempAvatar: () => {
    set({ tempAvatar: "" });
    localStorage.removeItem("tempAvatar");
  },
  setLoadingAvatar: (loadingAvatar) => set({ loadingAvatar }),
  setIsOnline: (isOnline) => set({ isOnline }),
  setCompanyComponentsAccess: (companyComponentsAccess) => set({ companyComponentsAccess }),
  getCompanyComponentsAccess: () => get().companyComponentsAccess,

  setOrginzationLogo: (logo)=> {
    let user = get().user;
    user.organization.logo = logo;
    set({ user });
  }

}),{
  name: "user",
  storage: createJSONStorage(() => localStorage), 
  partialize: (state) => ({
    user: state.user,
    tempAvatar: state.tempAvatar,
    loading: state.loading,
    loadingAvatar: state.loadingAvatar,
    companyComponentsAccess: state.companyComponentsAccess,
  }),
}));