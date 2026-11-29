
import { Link } from "react-router-dom";
import { Card } from "./UI/Card";

function UserCard({ user }) {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-600 text-xl font-bold text-white shadow-md">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0">
          <h2 className="truncate text-lg font-bold text-fg">
            {user.name}
          </h2>
          <p className="truncate text-sm text-muted">{user.email}</p>
        </div>
      </div>

      <div className="mt-6 border-t border-line pt-4">
        <Link
          to={`/users/${user.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
        >
          View Profile <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Card>
  );
}

export default UserCard;
