
import { useParams, Link } from "react-router-dom";
import { useUser } from "../hooks/useUsers";

function UserDetail() {
  const { id } = useParams();

  const {
    data: user,
    isPending,
    isError,
    error,
    refetch,
  } = useUser(id);

  if (isPending) {
    return <p className="p-8 text-center">Loading user details...</p>;
  }

  if (isError) {
    return (
      <div className="space-y-4 p-8 text-center">
        <p className="text-red-500">{error.message}</p>
        <button
          onClick={() => refetch()}
          className="rounded-xl bg-primary px-5 py-2 text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!user || !user.id) {
    return (
      <div className="space-y-4 p-8">
        <h2>User not found!</h2>
        <Link to="/users">Back to Users</Link>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <h1 className="text-3xl font-bold text-fg">User Details</h1>

      <div className="rounded-2xl border border-line bg-surface p-6 shadow-sm">
        <h2 className="text-xl font-bold text-fg">{user.name}</h2>
        <p className="mt-2 text-muted">Email: {user.email}</p>
        <p className="mt-2 text-muted">Phone: {user.phone}</p>
        <p className="mt-2 text-muted">Website: {user.website}</p>
      </div>

      <Link
        to="/users"
        className="inline-block rounded-xl bg-primary px-5 py-2 text-white"
      >
        ← Back to Users
      </Link>
    </section>
  );
}

export default UserDetail;
