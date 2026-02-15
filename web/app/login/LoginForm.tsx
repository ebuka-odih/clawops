"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";
import { setMockSession } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type LoginFormProps = {
  nextPath: string;
};

export function LoginForm({ nextPath }: LoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("founder@contentclaw.dev");
  const [password, setPassword] = useState("password");

  return (
    <section className="section-shell py-20">
      <div className="glass-panel-strong mx-auto max-w-md rounded-3xl p-6 sm:p-8">
        <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent2 text-white">
          <Sparkles className="h-5 w-5" />
        </div>
        <h1 className="mt-4 font-heading text-3xl font-semibold">Log in</h1>
        <p className="mt-1 text-sm text-muted">MVP auth guard with localStorage token.</p>

        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            setMockSession(email);
            router.push(nextPath);
          }}
        >
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <Input
              id="password"
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          <Button type="submit" className="w-full">
            Continue to app
          </Button>
        </form>
      </div>
    </section>
  );
}
