import { useMutation } from "@tanstack/react-query";
import { forgotPassword } from "../api/authApi";

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: forgotPassword,
    onError: (error) => {
      console.error("Forgot password request failed:", error?.response?.data?.message);
    },
  });
};
