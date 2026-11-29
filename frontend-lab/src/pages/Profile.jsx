import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  return (
    <div>
      <h1>My Profile</h1>
      <p>Welcome, {user.email}!</p>
      <p>You have successfully accessed the protected page.</p>
    </div>
  );
}

export default Profile;