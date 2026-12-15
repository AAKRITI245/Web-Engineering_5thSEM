
import { useQuery } from "@tanstack/react-query";
import { fetchUsers, fetchUser } from "../api/users";

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const users = await fetchUsers();

      const savedUsers = JSON.parse(
        localStorage.getItem("added-users") || "[]"
      );

      return [...users, ...savedUsers];
    },
  });
};

export const useUser = (id) => {
  return useQuery({
    queryKey: ["users", id],
    queryFn: () => fetchUser(id),
    enabled: !!id,
  });
};
