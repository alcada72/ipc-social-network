import { SigninForm } from "@/components/auth/signin-form";
import { Logo } from "@/components/ui/logo";
import Link from "next/link";

export default function page() {
  return (
    <div className="max-w-lg mx-auto mt-12 px-6 ">
      <Logo size={56} />
      <h1 className="mt-6 text-2xl ">Entre na sua conta</h1>
      <div className="mt-10 mb-14 flex flex-col gap-4">
        <SigninForm />
      </div>
      <div className="flex flex-col justify-center items-center gap-1 md:flex-row">
        <div className="text-gray-400">Ainda não tem uma conta?</div>
        <Link className="hover:underline hover:text-blue-400"href="/signup">Cadastre-se</Link>
      </div>
    </div>
  );
}
