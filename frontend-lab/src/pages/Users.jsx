
import UserCard from "../components/UserCard";
import useLocalStorage from "../hooks/useLocalStorage";

const users = [
  { id: 1, name: "AaKriti", email: "aakriti@example.com" },
  { id: 2, name: "Shreya", email: "sher@example.com" },
  { id: 3, name: "Ankit", email: "ankit@example.com" },
];

function Users() {
  const [search, setSearch] = useLocalStorage("userSearch", "");

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.email}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="space-y-8">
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

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-fg">All Members</h2>
          <p className="mt-1 text-sm text-muted">
            Browse and search registered members.
          </p>
        </div>

        <div className="relative w-full sm:max-w-sm">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted">
            ⌕
          </span>
          <input
            type="search"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search users"
            className="w-full rounded-2xl border border-line bg-surface py-3 pl-11 pr-4 text-sm text-fg shadow-sm outline-none transition placeholder:text-muted focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))
        ) : (
          <div className="col-span-full rounded-2xl border border-dashed border-line bg-surface p-12 text-center">
            <div className="text-4xl">🔍</div>
            <h3 className="mt-4 text-lg font-bold text-fg">
              No users found
            </h3>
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
