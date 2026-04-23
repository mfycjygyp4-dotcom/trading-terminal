import Link from "next/link";

export default function SignUpPage() {
  return (
    <main className="mx-auto max-w-md">
      <section className="card-surface space-y-5 p-6">
        <h1 className="text-2xl font-semibold">Créer un compte</h1>
        <input className="w-full rounded-xl border border-white/20 bg-black/20 px-4 py-3" placeholder="Nom d'utilisateur" type="text" />
        <input className="w-full rounded-xl border border-white/20 bg-black/20 px-4 py-3" placeholder="Email" type="email" />
        <input className="w-full rounded-xl border border-white/20 bg-black/20 px-4 py-3" placeholder="Mot de passe" type="password" />
        <button className="w-full rounded-full bg-rose px-4 py-2.5 font-medium text-plum">Créer mon espace</button>
        <p className="text-sm text-white/70">
          Déjà membre ? <Link href="/auth/sign-in" className="text-rose">Se connecter</Link>
        </p>
      </section>
    </main>
  );
}
