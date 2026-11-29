import { Link } from "react-router-dom";

function UserCard({ user }) {
  return (
    <div className="user-card">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <Link to={`/users/${user.id}`}>View Details</Link>
    </div>
  );
}

export default UserCard;