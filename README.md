# Velours Rooms — Prototype startup

Prototype premium d'une plateforme sociale dédiée aux love rooms (France), construit avec Next.js, TypeScript et Tailwind.

## Modules livrés
- Homepage premium (inspiration + découverte)
- Listing de love rooms
- Fiches détaillées
- Feed social (posts + likes/commentaires en UI)
- Profil utilisateur
- Auth (écrans sign-in / sign-up)
- Dashboard admin simple
- Modèle de données Prisma fourni dans `prisma/schema.prisma` pour la suite

## Stack
- Next.js 14 (App Router)
- React 18 + TypeScript
- Tailwind CSS
- Framer Motion (prêt à l'usage)

## Démarrage
```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000

## Note base de données
Le schéma Prisma est déjà présent pour l'évolution backend, mais le prototype fonctionne en données mockées sans DB.
