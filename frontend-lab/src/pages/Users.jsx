
import { useState } from "react";
import { useCreateUser } from "../hooks/useCreateUser";
import UserCard from "../components/UserCard";
import useUserStore from "../store/useUserStore";
import { useUsers } from "../hooks/useUsers";

function Users() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const search = useUserStore((state) => state.search);
  const setSearch = useUserStore((state) => state.setSearch);
  const viewMode = useUserStore((state) => state.viewMode);
  const setViewMode = useUserStore((state) => state.setViewMode);

  const createUserMutation = useCreateUser();

  const {
    data: users = [],
    isPending,
    isError,
    error,
    refetch,
  } = useUsers();

  function handleAddUser(e) {
    e.preventDefault();

    createUserMutation.mutate(
      { name, email },
      {
        onSuccess: () => {
          setName("");
          setEmail("");
        },
      }
    );
  }

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (isPending) {
    return <section className="p-8 text-center text-muted">Loading users...</section>;
  }

  if (isError) {
    return (
      <section className="space-y-4 p-8 text-center">
        <p className="text-red-500">Failed to load users: {error.message}</p>
        <button
          onClick={() => refetch()}
          className="rounded-xl bg-primary px-5 py-2 text-white"
        >
          Try Again
        </button>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-blue-600 to-sky-500 p-8 text-white shadow-xl sm:p-12">
        <div className="relative z-10 max-w-xl">
          <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-widest">
            Community
          </span>
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Meet Our Users
          </h1>
          <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
            Explore our community, find people, and discover their profiles.
          </p>
          <p className="mt-6 text-sm font-medium text-white/90">
            {users.length} registered members
          </p>
        </div>
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-24 right-20 h-64 w-64 rounded-full bg-cyan-300/20 blur-3xl" />
      </div>

      {/* Add User Form */}
      <form
        onSubmit={handleAddUser}
        className="space-y-4 rounded-2xl border border-line bg-surface p-6 shadow-sm"
      >
        <h2 className="text-xl font-bold text-fg">Add New User</h2>

        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full rounded-xl border border-line bg-surface p-3 text-fg"
        />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded-xl border border-line bg-surface p-3 text-fg"
        />

        <button
          type="submit"
          disabled={createUserMutation.isPending}
          className="rounded-xl bg-primary px-6 py-3 font-semibold text-white disabled:opacity-50"
        >
          {createUserMutation.isPending ? "Adding..." : "Add User"}
        </button>

        {createUserMutation.isError && (
          <p className="text-red-500">{createUserMutation.error.message}</p>
        )}
      </form>

      {/* Search and View Controls */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-fg">All Members</h2>
          <p className="mt-1 text-sm text-muted">
            Browse and search registered members.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative w-full sm:w-72">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">⌕</span>
            <input
              type="search"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search users"
              className="w-full rounded-2xl border border-line bg-surface py-3 pl-11 pr-4 text-sm text-fg shadow-sm outline-none transition placeholder:text-muted focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`rounded-xl px-4 py-2 font-semibold ${
                viewMode === "grid"
                  ? "bg-primary text-white"
                  : "border border-line text-fg"
              }`}
            >
              Grid
            </button>

            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`rounded-xl px-4 py-2 font-semibold ${
                viewMode === "list"
                  ? "bg-primary text-white"
                  : "border border-line text-fg"
              }`}
            >
              List
            </button>
          </div>
        </div>
      </div>

      {/* User Cards */}
      <div
        className={
          viewMode === "grid"
            ? "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            : "flex flex-col gap-4"
        }
      >
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))
        ) : (
          <div className="col-span-full rounded-2xl border border-dashed border-line bg-surface p-12 text-center">
            <div className="text-4xl">🔍</div>
            <h3 className="mt-4 text-lg font-bold text-fg">No users found</h3>
            <p className="mt-2 text-sm text-muted">
              Try searching with another name or email.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Users;
