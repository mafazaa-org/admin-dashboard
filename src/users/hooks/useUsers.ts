import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUsers, deleteUser } from "@/shared/services/users.service";
import { useAuth } from "@/shared/hooks/useAuth";
import { User } from "@/shared/types/user.types";

export const useUsers = () => {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  const usersQuery = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: () => getUsers(token as string),
    enabled: Boolean(token),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteUser(id, token as string),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });

  return {
    users: usersQuery.data ?? [],
    isLoading: usersQuery.isLoading,
    isError: usersQuery.isError,
    deleteUser: (id: string) => deleteMutation.mutate(id),
    isDeleting: deleteMutation.isPending,
  };
};



