# PROJET_CONTEXTE — SquadForge

> Source de vérité absolue. Lire EN ENTIER avant toute action.
> Toute décision qui contredit ce fichier est interdite.
> Si une demande sort de ce cadre : poser UNE question avant d'agir.

**Version** : 1.0
**Famille** : Perso
**Dernière mise à jour** : 2026-08-06

---

## 1. IDENTITÉ

| Champ | Valeur |
|---|---|
| Nom | SquadForge |
| Famille | Perso |
| Type | Outil IA — orchestrateur multi-agents (backend TypeScript) |
| Objectif (1 phrase) | Système d'agents (Prompt Engineer / Code Agent / Superviseur) censé automatiser un cycle INIT → PLAN → DEV → REVIEW → APPLY → COMPLETE sur un dépôt de code, avec sandbox, versionning d'état et exécution multi-agents. |
| Statut | **Abandonné à l'état de squelette** — un seul commit (14/03/2026), jamais repris depuis |
| Utilisateurs | Aucun (jamais fonctionnel) |
| Dernière mise à jour | 14/03/2026 (dernier commit) |

---

## 2. STACK TECHNIQUE

**Frontend :** Prévu (`frontend/chat`, `diff_viewer`, `plan_md_view`) — **dossiers absents du disque**, jamais créés malgré leur mention dans `plan.md`.

**Backend :** Node.js + TypeScript (`tsx`, `tsc`), aucun framework web. Point d'entrée prévu : `backend/services/orchestrator_service.ts`.

**Base de données :** Aucune — `repo_storage.ts` et `embeddings_storage.ts` sont des fichiers vides (1 ligne).

**Services externes :** Aucun câblé.

---

## 3. ARCHITECTURE

```
SquadForge/
├── backend/
│   ├── agents/       ← 3 fichiers, squelettes (7-8 lignes chacun)
│   ├── services/      ← 22 fichiers, quasi tous à 1 ligne (interfaces/vide)
│   ├── storage/       ← 2 fichiers à 1 ligne
│   └── utils/         ← constants.ts (32 lignes d'interfaces), logger.ts (1 ligne)
├── frontend/          ← mentionné dans plan.md, N'EXISTE PAS sur le disque
├── dist/, node_modules/
├── plan.md             (13 Ko — 8 phases "simulées", aucune implémentation réelle)
├── package.json, tsconfig.json
```

**Services actifs :** 22 fichiers dans `backend/services/` déclarés, **quasiment tous vides** (0 logique réelle) — dépasse le plafond de 20 modules en compte brut de fichiers, mais aucun n'est fonctionnel.

---

## 4. FONCTIONNALITÉS

**✅ Stables**
- Aucune — rien n'est fonctionnel.

**🚧 En cours**
- Aucune mission en cours.

**❌ Bugs connus**
- N/A — le code ne fait rien (fichiers vides ou interfaces seules), donc rien à faire planter.

**🔒 Hors scope**
- Toute reprise tant que son rôle par rapport à **Brain** (cible en construction, voir `V:\DEV\CLAUDE.md`) n'est pas clarifié — SquadForge vise conceptuellement le même terrain qu'un orchestrateur multi-agents.

---

## 5. RÈGLES SPÉCIFIQUES AU PROJET

- `plan.md` documente 8 "phases" avec des "diffs simulés" — **ce sont des diffs textuels dans la doc, pas des changements réellement appliqués au code**. À ne pas confondre avec un vrai historique de développement.

---

## 6. DÉCISIONS FIGÉES

| Date | Décision | Raison |
|---|---|---|
| | (aucune décision figée documentée) | |

---

## 7. FICHIERS DE DOCUMENTATION

| Fichier | Statut | Note |
|---|---|---|
| PROJET_CONTEXTE.md | ✅ créé le 2026-08-06 (absent avant) | |
| CHANGELOG.md | ❌ absent | |
| plan.md | Présent mais hors format standard — journal de planification simulée, pas un vrai CHANGELOG |

---

## 8. SESSION EN COURS

**Graphify :** ☐ Absent → à initialiser seulement si le projet est relancé pour de vrai
**Objectif de la session :** Audit de reprise (doc uniquement)
**Résultat fin de session :** PROJET_CONTEXTE.md créé, constat : projet à l'état de squelette non fonctionnel depuis mars 2026

---

## 9. BACKLOG

1. **Décision à prendre avec Kinder en priorité** : SquadForge est-il un brouillon abandonné à archiver, ou une base de réflexion à récupérer pour la construction de **Brain** (l'orchestrateur multi-agents cible décrit dans `V:\DEV\CLAUDE.md`) ? Le chevauchement conceptuel est frappant (agents, orchestrateur, INIT→PLAN→DEV→REVIEW→APPLY→COMPLETE) et mérite une clarification avant toute autre action.
2. Si abandon confirmé : le dossier est un candidat à l'archivage (`_archives/` ou suppression), aucun code réel à perdre.
3. Si reprise décidée : tout est à construire, `plan.md` n'est qu'une intention non implémentée — repartir d'un vrai cadrage (Vision → Figer → Plan → Exécution) plutôt que de continuer les "phases simulées".
4. Absence de `CHANGELOG.md` et de `graphify-out/` — sans objet tant que le projet reste un squelette.
