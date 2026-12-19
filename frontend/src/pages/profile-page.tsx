import { Card } from "../components/ui/card";
import { useAuth } from "../features/auth/use-auth";

export function ProfilePage() {
  const { user, token } = useAuth();

  return (
    <main className="space-y-6 font-sans">

      {/* Profile Header */}
      <Card className="rounded-[2rem] px-8 py-7">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Profile
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
          Account details
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          View your personal information and account status.
        </p>
      </Card>

      {/* Profile Information */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {/* Username */}
        <Card className="min-w-0 rounded-[1.5rem] p-6 transition-all duration-300 hover:shadow-lg">
          <p className="text-sm font-medium text-slate-500">
            Username
          </p>

          <h2 className="mt-3 break-words text-xl font-semibold tracking-tight text-slate-900">
            {user?.username ?? "Unknown"}
          </h2>
        </Card>

        {/* Email */}
        <Card className="min-w-0 rounded-[1.5rem] p-6 transition-all duration-300 hover:shadow-lg">
          <p className="text-sm font-medium text-slate-500">
            Email address
          </p>

          <h2 className="mt-3 break-all text-base font-medium text-slate-900">
            {user?.email ?? "Unknown"}
          </h2>
        </Card>

        {/* Session Status */}
        <Card className="min-w-0 rounded-[1.5rem] p-6 transition-all duration-300 hover:shadow-lg">
          <p className="text-sm font-medium text-slate-500">
            Session status
          </p>

          <div
            className={`mt-3 inline-flex max-w-full items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold ${
              token
                ? "bg-emerald-50 text-emerald-700"
                : "bg-slate-100 text-slate-500"
            }`}
          >
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${
                token ? "bg-emerald-500" : "bg-slate-400"
              }`}
            />

            {token ? "Authenticated" : "Signed out"}
          </div>
        </Card>

        {/* Member Since */}
        <Card className="min-w-0 rounded-[1.5rem] p-6 transition-all duration-300 hover:shadow-lg">
          <p className="text-sm font-medium text-slate-500">
            Member since
          </p>

          <h2 className="mt-3 text-lg font-semibold tracking-tight text-slate-900">
            {user?.created_at
              ? new Date(user.created_at).toLocaleDateString(
                  "en-IN",
                  {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    timeZone: "Asia/Kolkata",
                  }
                )
              : "Unknown"}
          </h2>
        </Card>

      </section>
    </main>
  );
}