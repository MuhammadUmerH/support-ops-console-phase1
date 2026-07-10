import { useMutation } from "@tanstack/react-query";
import { chatWithAI } from "../api/ai";

export function useAI() {
  return useMutation({
    mutationFn: chatWithAI,
  });
}
