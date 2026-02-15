import { LoginForm } from "@/app/login/LoginForm";

type LoginPageProps = {
  searchParams?: {
    next?: string;
  };
};

function normalizeNext(nextParam?: string) {
  if (!nextParam) {
    return "/app";
  }

  if (!nextParam.startsWith("/")) {
    return "/app";
  }

  return nextParam;
}

export default function LoginPage({ searchParams }: LoginPageProps) {
  return <LoginForm nextPath={normalizeNext(searchParams?.next)} />;
}
