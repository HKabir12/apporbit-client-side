import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import Swal from "sweetalert2";

const ManageUsers = () => {
  const { user: currentUser } = useAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const { data: users = [], isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await axiosSecure.get("/users");
      return res.data;
    },
  });

  // ✅ Role update
  const mutation = useMutation({
    mutationFn: ({ id, role }) =>
      axiosSecure.patch(`/users/${id}/role`, { role }),
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
      Swal.fire("✅ Success", "Role updated successfully", "success");
    },
    onError: () => {
      Swal.fire("❌ Error", "Failed to update role", "error");
    },
  });

  if (isLoading) return <div className="text-center">Loading users...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">👥 Manage Users</h2>
      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>
                  {currentUser?.name || currentUser?.displayName || "N/A"}
                </td>
                <td>{user.email}</td>
                <td>{user.role || "user"}</td>
                <td className="space-x-2">
                  <button
                    className="btn btn-sm btn-accent"
                    disabled={user.role === "moderator"}
                    onClick={() =>
                      mutation.mutate({ id: user._id, role: "moderator" })
                    }
                  >
                    Make Moderator
                  </button>
                  <button
                    className="btn btn-sm btn-warning"
                    disabled={user.role === "admin"}
                    onClick={() =>
                      mutation.mutate({ id: user._id, role: "admin" })
                    }
                  >
                    Make Admin
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
