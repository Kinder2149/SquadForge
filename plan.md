## Phase 1 — Fondations du Système

### Rôles des Agents
- Agent A (Prompt Engineer) : analyse demandes, génère MissionPackage, crée MasterPrompt, vérifie diffs, met à jour plan.md
- Agent B (Code Agent) : exécute MasterPrompt, crée/modifie fichiers, met à jour tests, fournit rationale
- Superviseur (optionnel) : contrôle workflow, détecte boucles et conflits

### Structure du projet
- backend/
  - agents/
    - prompt_engineer.ts (squelette, sans logique)
    - code_agent.ts (squelette, sans logique)
    - supervisor.ts (squelette, sans logique)
  - services/
    - fileops_service.ts (squelette, sans logique)
    - memory_service.ts (squelette, sans logique)
    - orchestrator_service.ts (squelette, sans logique)
    - sandbox_runner.ts (squelette, sans logique)
  - storage/
    - repo_storage.ts (squelette, sans logique)
    - embeddings_storage.ts (squelette, sans logique)
  - utils/
    - logger.ts (squelette, sans logique)
    - constants.ts (définitions d'interfaces)
- frontend/
  - chat/ (placeholder)
  - diff_viewer/ (placeholder)
  - plan_md_view/ (placeholder)
- plan.md (ce fichier)

### Formats internes
- interface MissionPackage { title: string; objective: string; acceptanceCriteria: string[]; filesAffected: string[]; constraints: string[]; rules: string[]; testsRequired: string[]; estimation: string; }
- interface MasterPrompt { context: string; mission: MissionPackage; constraints: string[]; outputFormat: string; forbiddenFiles: string[]; }

### Checklist Workflow
- INIT → PLAN → DEV → REVIEW → APPLY → COMPLETE

### Règles et contraintes
- Aucun hardcode métier. Pas de constantes en dur en dehors des définitions de formats.
- Tous les fichiers versionnés, aucune duplication, pas de fichiers zombies.
- Nomenclature: dossiers en snake_case, services/enums en camelCase.
- Documentation ici (plan.md) pour chaque ajout.

### Diff simulé (ajouts)
```diff
+ backend/
+ backend/agents/
+ backend/agents/prompt_engineer.ts
+ backend/agents/code_agent.ts
+ backend/agents/supervisor.ts
+ backend/services/
+ backend/services/fileops_service.ts
+ backend/services/memory_service.ts
+ backend/services/orchestrator_service.ts
+ backend/services/sandbox_runner.ts
+ backend/storage/
+ backend/storage/repo_storage.ts
+ backend/storage/embeddings_storage.ts
+ backend/utils/
+ backend/utils/logger.ts
+ backend/utils/constants.ts
+ frontend/
+ frontend/chat/
+ frontend/diff_viewer/
+ frontend/plan_md_view/
+ plan.md
```

## Phase 2 — Gestion de Projet / Project Manager Layer

### Services créés
- ProjectManagerService : service central pour gérer projets
- MemoryProjectService : stockage persisté des projets, états et résumés
- FileExplorerService : exploration automatique des fichiers
- AgentAbstractionService : API interne pour agents (lecture/écriture)

### Structure du projet (mis à jour)
- backend/
  - services/
    - agent_abstraction_service.ts (squelette, API agents)
    - file_explorer_service.ts (squelette, exploration arborescence)
    - memory_project_service.ts (squelette, persistence projet)
    - project_manager_service.ts (squelette, orchestration projet)
  - utils/
    - constants.ts (ajout types ProjectState, FileEntry, AgentRequest)
- plan.md (mise à jour Phase 2)

### Interfaces / Types
- interface ProjectState { projectId: string; files: FileEntry[]; summary: string; lastUpdated: Date; }
- interface FileEntry { path: string; content: string; isDirectory: boolean; }
- interface AgentRequest { agentId: string; action: string; targetFile: string; payload?: any; }

### Simulation d'exploration (conceptuelle)
- FileExplorerService doit exposer des méthodes pour lire récursivement l'arborescence et retourner une liste de `FileEntry`.
- ProjectManagerService orchestre la lecture initiale, crée un `ProjectState` et délègue à MemoryProjectService pour persister.
- AgentAbstractionService fournit des endpoints internes (lecture/écriture) pour agents.

### Checklist Workflow
- INIT → PLAN → DEV → REVIEW → APPLY → COMPLETE

### Diff simulé (Phase 2)
```diff
+ backend/services/agent_abstraction_service.ts
+ backend/services/file_explorer_service.ts
+ backend/services/memory_project_service.ts
+ backend/services/project_manager_service.ts
~ backend/utils/constants.ts (ajout interfaces ProjectState, FileEntry, AgentRequest)
~ plan.md (ajout section Phase 2)
```

## Phase 3 — Système d’Agents Collaboratifs

### Rôles des Agents
- Agent A (Prompt Engineer) : analyse demandes utilisateur, génère MissionPackage, crée MasterPrompt, vérifie diffs, met à jour plan.md, communique avec Agent B
- Agent B (Code Agent) : applique MasterPrompt, crée/modifie fichiers, génère diffs, tests, communique avec Agent A
- Superviseur : contrôle workflow, détecte boucles, supervise échanges A↔B

### Langage interne A2A
- interface AgentMessage { senderId: string; recipientId: string; action: string; payload?: any; timestamp: Date }
- interface AgentResponse { status: string; messageId: string; payload?: any }

### Exemples A2A
- Agent A → B: AgentMessage { senderId: "agentA", recipientId: "agentB", action: "APPLY_PROMPT", payload: { promptId: "mp-001" }, timestamp: new Date() }
- Agent B → A: AgentResponse { status: "OK", messageId: "msg-123", payload: { diffSummary: "3 files changed" } }

### Checklist Workflow
- INIT → PLAN → DEV → REVIEW → APPLY → COMPLETE

### Diff simulé (Phase 3)
```diff
~ backend/agents/prompt_engineer.ts (ajout API et communication A2A)
~ backend/agents/code_agent.ts (ajout API et communication A2A)
~ backend/agents/supervisor.ts (ajout API de supervision)
~ backend/utils/constants.ts (ajout AgentMessage, AgentResponse)
~ plan.md (ajout section Phase 3)
```

## Phase 4 — Terminal & Interface type Windsurf (UI/UX)

### Composants Frontend
- Chat : communication avec utilisateur et agents
- Diff Viewer : affichage des diffs générés par Agent B
- File Tree : exploration des fichiers projet
- Terminal : exécution commandes Dart / pnpm simulée
- PlanMD View : affichage et navigation du plan.md

### Simulation Workflow
- Agent A → Agent B : MasterPrompt envoyé depuis chat
- Diff affiché dans Diff Viewer
- Logs actions visibles dans terminal / console

### Checklist Workflow
- INIT → PLAN → DEV → REVIEW → APPLY → COMPLETE

### Diff simulé (Phase 4)
```diff
+ frontend/file_tree/
+ frontend/terminal/
~ plan.md (ajout section Phase 4)
```

## Phase 5 — Système de Construction du Code (Builder Layer)

### Services Backend
- FileOpsService : lecture et écriture sécurisée des fichiers projet
- BuilderService : génération et application de patchs, diff propre
- SandboxService : exécution sécurisée, rollback et protection

### Interfaces / Types
- interface Patch { targetFile: string; changes: string; author: string; timestamp: Date }
- interface Rollback { patchId: string; appliedAt: Date; reverted: boolean }

### Exemples et Workflow
- Lecture/écriture via FileOpsService
- Création patch via BuilderService → application ou rollback si erreur
- Exécution dans SandboxService avec isolation et possibilité de revert
- Logs et audit visibles via plan.md

### Checklist Workflow
- INIT → PLAN → DEV → REVIEW → APPLY → COMPLETE

### Diff simulé (Phase 5)
```diff
+ backend/services/builder_service.ts
+ backend/services/sandbox_service.ts
~ backend/utils/constants.ts (ajout interfaces Patch, Rollback)
~ plan.md (ajout section Phase 5)
```

## Phase 6 — Qualité & Sécurité

### Services Backend
- ValidationService : validation automatique des actions agents
- TestService : lint, analyse statique, tests automatisés
- MetricsService : collecte métriques qualité et cohérence
- MonitoringService : logs, fallback, alertes

### Interfaces / Types
- interface TestResult { testId: string; status: 'pass' | 'fail'; details?: string; timestamp: Date }
- interface Metric { metricId: string; value: number; description?: string; timestamp: Date }
- interface Alert { alertId: string; type: string; message: string; timestamp: Date }

### Exemples et Workflow
- Validation des actions agents via ValidationService
- Exécution tests automatiques via TestService
- Collecte et analyse des métriques via MetricsService
- Alertes et monitoring via MonitoringService

### Checklist Workflow
- INIT → PLAN → DEV → REVIEW → APPLY → COMPLETE

### Diff simulé (Phase 6)
```diff
+ backend/services/validation_service.ts
+ backend/services/test_service.ts
+ backend/services/metrics_service.ts
+ backend/services/monitoring_service.ts
~ backend/utils/constants.ts (ajout interfaces TestResult, Metric, Alert)
~ plan.md (ajout section Phase 6)
```

## Phase 7 — Optimisation & Mode Production

### Services Backend
- OptimizationService : optimisation du contexte LLM
- StateVersioningService : compression et versionning des états internes
- MultiAgentService : exécution multi-agents parallèle
- LocalProviderService : connexion provider LLM local

### Interfaces / Types
- interface StateSnapshot { snapshotId: string; state: any; timestamp: Date }
- interface OptimizationMetric { metricId: string; value: number; description?: string; timestamp: Date }

### Exemples et Workflow
- Trim et optimisation du contexte via OptimizationService
- Snapshot et versionning via StateVersioningService
- Multi-agents exécutés via MultiAgentService
- Connexion provider local via LocalProviderService

### Checklist Workflow
- INIT → PLAN → DEV → REVIEW → APPLY → COMPLETE

### Diff simulé (Phase 7)
```diff
+ backend/services/optimization_service.ts
+ backend/services/state_versioning_service.ts
+ backend/services/multi_agent_service.ts
+ backend/services/local_provider_service.ts
~ backend/utils/constants.ts (ajout interfaces StateSnapshot, OptimizationMetric)
~ plan.md (ajout section Phase 7)
```

## Phase 8 — Intégration & Tests Réels

### Objectif
Tester et valider l'intégration complète du système LLM Local avec tous les services backend, frontend, agents et le workflow complet INIT → PLAN → DEV → REVIEW → APPLY → COMPLETE.

### Critères d’acceptation
- Tous les services backend instanciés et fonctionnels (FileOpsService, BuilderService, SandboxService, ValidationService, TestService, MetricsService, MonitoringService, OptimizationService, StateVersioningService, MultiAgentService, LocalProviderService).
- Workflow complet simulé sur un projet test « LLMLocalDemo » avec MasterPrompts simples.
- Patchs générés et appliqués via BuilderService, rollback fonctionnel via SandboxService en cas d’erreur.
- Logs, métriques et alertes collectés et consultables.
- Frontend (chat, diff viewer, file tree, terminal, plan_md_view) reflète les actions clés.
- plan.md mis à jour automatiquement avec étapes et résultats.

### Scénario de test (conceptuel)
1. INIT: Création du projet « LLMLocalDemo » et initialisation de l’état via ProjectManagerService / MemoryProjectService.
2. PLAN: Agent A produit un MasterPrompt minimal, consigne dans la mémoire projet.
3. DEV: Agent B génère un patch (BuilderService) puis application via FileOpsService; exécution en SandboxService.
4. REVIEW: ValidationService + TestService; en cas d’échec, rollback via SandboxService.
5. APPLY: Application finale du patch validé; mise à jour StateVersioningService (snapshot) et MetricsService.
6. COMPLETE: OptimizationService (trim/contexte), MultiAgentService (exécution parallèle de 2 agents sur tâches indépendantes), Logging/Alerting via MonitoringService.

### Communication Agents (A2A)
- Tous les échanges A↔B utilisent AgentMessage/AgentResponse.

### Checklist Workflow
- INIT → PLAN → DEV → REVIEW → APPLY → COMPLETE

### Diff simulé (Phase 8)
```diff
~ plan.md (ajout section Phase 8 — Intégration & Tests Réels)
```

## Phase 0 — Audit & Initialisation (Déterministe)

### Objectif
Garantir que l’arborescence, les noms et les fichiers obligatoires existent et respectent les conventions avant exécution des phases.

### Vérifications exécutées
- Présence des dossiers et fichiers clés:
  - backend/agents/{prompt_engineer.ts, code_agent.ts, supervisor.ts}
  - backend/services/{fileops_service.ts, memory_service.ts, orchestrator_service.ts, sandbox_runner.ts, project_manager_service.ts, memory_project_service.ts, file_explorer_service.ts, agent_abstraction_service.ts, builder_service.ts, sandbox_service.ts, validation_service.ts, test_service.ts, metrics_service.ts, monitoring_service.ts, optimization_service.ts, state_versioning_service.ts, multi_agent_service.ts, local_provider_service.ts}
  - backend/storage/{repo_storage.ts, embeddings_storage.ts}
  - backend/utils/{logger.ts, constants.ts}
  - frontend/{chat/, diff_viewer/, file_tree/, terminal/, plan_md_view/}
  - plan.md
- Conventions de nommage: snake_case pour dossiers, camelCase pour services/utilitaires.
- Aucun fichier manquant requis par les Phases 1→8.

### Actions Phase 0
- Mise à jour de plan.md pour tracer l’audit initial (aucun autre fichier modifié).

### Checklist Workflow (contrôle)
- INIT → PLAN → DEV → REVIEW → APPLY → COMPLETE

### Diff simulé (Phase 0)
```diff
~ plan.md (ajout section Phase 0 — Audit & Initialisation)
```
