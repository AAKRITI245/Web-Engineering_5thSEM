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
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Users Page</h1>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="user-list">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))
        ) : (
          <p>No users found.</p>
        )}
      </div>
    </div>
  );
}

export default Users;