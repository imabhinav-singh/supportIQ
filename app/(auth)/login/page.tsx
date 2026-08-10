import { Suspense } from "react";
import Link from "next/link";

import { AuthCard } from "@/features/auth/components/auth-card";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata = {
  title: "Sign in",
};

// This page reads the `next` search param (where to send the user after
// signing in), so it needs to be rendered per-request rather than
// statically prerendered at build time.
export const dynamic = "force-dynamic";

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome back"
      description="Sign in to your workspace to continue."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            href="/signup"
            className="font-medium text-primary hover:underline"
          >
            Sign up
          </Link>
        </>
      }
    >
      <Suspense>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
