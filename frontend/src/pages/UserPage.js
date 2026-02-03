import { useAuth } from "../context/AuthContext";

export default function UserPage() {
  const { user } = useAuth();

  if (!user) return <p>Ładowanie...</p>;

  return (
    <div>
      <h2>Aktualnie zalogowany użytkownik</h2>
      <div>
        <p><b>ID:</b> {user.user_id}</p>
        <p><b>Login:</b> {user.username}</p>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Rola:</b> {user.role}</p>
        <p><b>Utworzono:</b> {new Date(user.created_at).toLocaleString()}</p>
      </div>
    </div>
  );
}
