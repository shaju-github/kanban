import { getSession } from '@/lib/session';
import { logout } from '@/app/actions/auth';

export default async function UserMenu() {
  const session = await getSession();
  if (!session) return null;

  return (
    <div className="ml-auto flex items-center gap-4">
      <span className="text-white/80 text-sm hidden sm:block">
        {session.name}
      </span>
      <form action={logout}>
        <button
          type="submit"
          className="text-white/70 hover:text-white text-sm font-medium border border-white/20 hover:border-white/50 px-3 py-1.5 rounded-lg transition"
        >
          Sign out
        </button>
      </form>
    </div>
  );
}
