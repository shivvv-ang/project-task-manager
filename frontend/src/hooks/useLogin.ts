import { useMutation } from "@tanstack/react-query";
import API from "../api/axios";

interface LoginPayload {
  email: string;
  password: string;
}

export const useLogin = () => {
  return useMutation({
    mutationFn: async (payload: LoginPayload) => {
      const { data } = await API.post("/auth/login", payload);
      localStorage.setItem("token", data.token);
      return data;
    },
  });
};
