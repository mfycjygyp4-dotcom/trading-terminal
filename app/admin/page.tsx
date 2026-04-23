const stats = [
  { label: "Rooms publiées", value: "128" },
  { label: "Posts cette semaine", value: "482" },
  { label: "Taux de conversion", value: "6.8%" },
  { label: "Signalements en attente", value: "4" }
];

export default function AdminPage() {
  return (
    <main className="space-y-8 pb-10">
      <section>
        <h1 className="text-3xl font-semibold">Dashboard admin</h1>
        <p className="text-sm text-white/70">Pilotage rapide des contenus, réservations et signaux modération.</p>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <article key={item.label} className="card-surface p-5">
            <p className="text-sm text-white/65">{item.label}</p>
            <p className="mt-1 text-3xl font-semibold text-rose">{item.value}</p>
          </article>
        ))}
      </section>
      <section className="card-surface overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/10 text-white/70">
            <tr>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Élément</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-white/10">
              <td className="px-4 py-3">Post</td>
              <td className="px-4 py-3">post_44</td>
              <td className="px-4 py-3 text-gold">À vérifier</td>
              <td className="px-4 py-3 text-rose">Ouvrir</td>
            </tr>
            <tr className="border-t border-white/10">
              <td className="px-4 py-3">Room</td>
              <td className="px-4 py-3">Suite Pearl</td>
              <td className="px-4 py-3 text-green-300">Validée</td>
              <td className="px-4 py-3 text-rose">Voir</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  );
}
