
import { useMutation } from "@tanstack/react-query";
import API from "../api/axios";

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export const useRegister = () => {
  return useMutation({
    mutationFn: async (payload: RegisterPayload) => {
      const { data } = await API.post("/auth/register", payload);
      return data;
    },
  });
};
