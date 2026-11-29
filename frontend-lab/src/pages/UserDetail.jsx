import { useParams, Link } from "react-router-dom";

const users = [
  { id: 1, name: "Aarav", email: "aarav@example.com" },
  { id: 2, name: "Sita", email: "sita@example.com" },
  { id: 3, name: "Ram", email: "ram@example.com" },
];

function UserDetail() {
  const { id } = useParams();

  const user = users.find((item) => item.id === Number(id));

  if (!user) {
    return <h2>User not found!</h2>;
  }

  return (
    <div>
      <h1>User Details</h1>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <Link to="/users">Back to Users</Link>
    </div>
  );
}

export default UserDetail;