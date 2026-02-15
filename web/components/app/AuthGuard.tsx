"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { TOKEN_STORAGE_KEY } from "@/lib/api";

type AuthGuardProps = {
  children: React.ReactNode;
};

export function AuthGuard({ children }: AuthGuardProps) {
  const [ready, setReady] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = window.localStorage.getItem(TOKEN_STORAGE_KEY);

    if (!token) {
      router.replace(`/login?next=${encodeURIComponent(pathname || "/app")}`);
      return;
    }

    setReady(true);
  }, [pathname, router]);

  if (!ready) {
    return (
      <div className="section-shell py-16">
        <div className="glass-panel mx-auto max-w-xl rounded-2xl p-6 text-center text-sm text-muted">
          Checking session...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
