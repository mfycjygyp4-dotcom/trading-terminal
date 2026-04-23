import Link from "next/link";

export default function SignInPage() {
  return (
    <main className="mx-auto max-w-md">
      <section className="card-surface space-y-5 p-6">
        <h1 className="text-2xl font-semibold">Connexion</h1>
        <input className="w-full rounded-xl border border-white/20 bg-black/20 px-4 py-3" placeholder="Email" type="email" />
        <input className="w-full rounded-xl border border-white/20 bg-black/20 px-4 py-3" placeholder="Mot de passe" type="password" />
        <button className="w-full rounded-full bg-rose px-4 py-2.5 font-medium text-plum">Se connecter</button>
        <p className="text-sm text-white/70">
          Pas encore de compte ? <Link href="/auth/sign-up" className="text-rose">Créer un compte</Link>
        </p>
      </section>
    </main>
  );
}
