
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser } from "../api/users";

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (user) => {
      const response = await createUser(user);

      return {
        ...response,
        ...user,
        id: Date.now(),
        isLocal: true,
      };
    },

    onSuccess: (newUser) => {
      const savedUsers = JSON.parse(
        localStorage.getItem("added-users") || "[]"
      );

      localStorage.setItem(
        "added-users",
        JSON.stringify([...savedUsers, newUser])
      );

      queryClient.setQueryData(["users"], (oldUsers = []) => [
        ...oldUsers,
        newUser,
      ]);
    },
  });
}
