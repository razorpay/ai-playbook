# Razorpay AI Playbook — Changelog

Version history for the playbook. Each entry covers what changed, why, and where to find the work.

The Master Index used to carry this changelog inline. As of v0.23 it lives here so the Master Index can be a navigation tool rather than a release log. See [INDEX.md](./INDEX.md) for the canonical table of contents.

---

## v0.74 — public content rule enforced (2026-12-08)

The repo and hub are public, but the corpus carried named role-holders with Slack handles, 278 Slack archive links that exposed workspace channel IDs, and links to internal Google Docs. That broke the playbook's own "no personal names" rule and was flagged as an internal-information exposure (Strix ISS-3933180).

**What changed.**

- **Roles, not people.** §0.6, the H.7 escalation card, Appendix F's owner column, Appendix D, and the v0.23 entry below now use role names only. Current holders live in the program tracker; `#ai-help` routes readers to them.
- **Channels by handle, not ID.** Every `slack.com/archives/…` link is now plain `#channel` text, including the generator templates for the homepage, 404 page, and Concierge bundle.
- **Internal docs named, not linked.** The Claude Max SOP and Analytics Knowledge Hub guide are named with "ask in `#ai-help` for the link".
- **The rule is enforced.** `hub/scripts/check-public-content.mjs` runs before every hub build and fails on Slack channel IDs, Google Docs or Drive links, and personal Slack handles. CONTRIBUTING.md now states the rule this way: channel handles are fine; names, channel IDs, and internal doc links are not.
- **Version markers bumped.** README, INDEX, manifest, and generated Concierge material now report v0.74 / 2026-12-08.

---

## v0.73 — provisioned routes in White Belt setup (2026-09-10)

W.5 still told every new builder to run the LiteLLM setup and prove a gateway-specific check, although support now provisions some builders on separate Claude Team or Claude Max routes. Applying the LiteLLM settings to those routes can undo the migration support assigned.

**What changed.**

- **Route choice now comes before installation.** W.5 keeps LiteLLM as the default path but sends explicitly provisioned Team and Max readers to Y.8 and their current support SOP.
- **Examples and evidence are route-scoped.** The setup script, settings sample, dashboard advice, seven-check gate, and pinned references now identify themselves as LiteLLM-specific.
- **Version markers bumped.** README, INDEX, manifest, course curriculum, and generated Concierge material now report v0.73 / 2026-09-10.

---

## v0.72 — refresh Concierge release metadata (2026-09-03)

The root README and Master Index had advanced to v0.61, but `manifest.yml` and the generated Playbook Concierge bundle still identified v0.59. That split let manifest-backed hub metadata and uploaded Concierge guidance report an older release while selected generated records were being updated by hand.

**What changed.**

- **Release metadata aligned.** README, INDEX, and `manifest.yml` now identify v0.72 / 2026-09-03.
- **Concierge bundle regenerated.** The generated routing spine, project instructions, and quick-reference cards now come from one current source snapshot rather than a mixture of v0.59 metadata and later manual updates.

## v0.71 — drafted appendix routing metadata (2026-09-02)

Appendices D and F are live, drafted references in their source frontmatter and the Master Index, but the slug registry still labelled both as drafted skeletons. Appendix D's manifest record also retained its original May seed metadata, so generated Concierge routing understated a fifteen-entry support FAQ.

**What changed.**

- **Appendix statuses agree across surfaces.** `slugs.yml` now marks both live references as drafted, matching their source files and `INDEX.md`.
- **Appendix D and F routing details match their sources.** The manifest now carries each appendix's current outcome, timing, tags, and review date.
- **Version markers bumped.** README, INDEX, and manifest now report v0.71; course curriculum and generated Concierge material carry the 2026-09-02 refresh.

---

## v0.70 — production proof for full-stack quest work (2026-09-04)

Razorpay's first announced Full Stack Builder production launch crossed product, service, and infrastructure surfaces, used staged exposure, and reported merchant-visible outcomes. Quest B-2 still treated two merged PRs as the complete artefact, so a candidate could claim cross-layer shipping without proving that the coordinated change reached users or passed its acceptance signal.

**What changed.**

- **Quest B-2 closes the release loop.** Full-stack candidates now map every affected surface, plan compatibility and rollout, distinguish merge from release, and verify the user journey after the observation window.
- **One copyable production receipt.** The quest records revisions, deploy order, first cohort, observed signals, recovery ownership, user acceptance, and outcome state without pretending a longer-term result is already known.
- **Certification surfaces aligned.** The Master Index and Black Belt badge now require the same production proof for the full-stack path; README, INDEX, `manifest.yml`, and generated project knowledge identify v0.70 / 2026-09-04.

## v0.69 — canonical certification contract (2026-09-04)

The Master Index duplicated Appendix L's certification policy but disagreed with it on belt evidence, reviewer requirements, tracker fields, and recertification. A candidate following the shorter index contract could therefore submit evidence that the canonical appendix would reject.

**What changed.**

- **One certification contract.** The Master Index now routes readers to Appendix L's evidence matrix, reviewer protocol, and tracker schema instead of maintaining a conflicting policy copy.
- **Release surfaces aligned.** README, INDEX, `manifest.yml`, and generated project knowledge now identify v0.69 / 2026-09-04.

## v0.68 — evergreen skill reference and acceptance labels (2026-09-01)

Seven maintainer and test files still described current reference workflows as release-bound work from v0.8 or v0.12. Those labels made live acceptance suites look archival and left speculative Compass-vendoring language beside the v0.66 distribution boundary.

**What changed.**

- **Acceptance suites are current by contract.** Test instructions now apply before any release, and coverage statements describe the current cases or layer specs rather than an old playbook release.
- **Distribution remains explicit.** Maintainer READMEs describe optional supported packaging without implying that the repository proves installation or that Compass vendoring is scheduled.
- **Calibration evidence stays attached to the runtime.** Learner walkthroughs now belong to the supported distribution's calibration retro instead of a release-numbered retro that never updates.
- **Version markers bumped.** README, INDEX, manifest, course curriculum, and generated Concierge material now report v0.68 / 2026-09-01.

---

## v0.67 — durable Black Belt reference labels (2026-09-01)

Five Black Belt pages still tied live skill examples and prerequisites to playbook releases v0.7, v0.8, or v0.12. The current repository is v0.67, and the in-repo skill directories are reference definitions rather than evidence of runtime distribution.

**What changed.**

- **Examples now survive release bumps.** Part A and B point to the current SKILL.md anatomy and in-repo reference definitions without freezing those lessons to old playbook versions.
- **Runtime status stays explicit.** B.11 no longer claims `pre-ship-check` runs on every PR; the routing exercise applies where a team has actually distributed the reference as a runtime workflow.
- **Version markers bumped.** README, INDEX, manifest, course curriculum, and generated Concierge material now report v0.67 / 2026-09-01.

---

## v0.66 — runtime command discovery in Prologue (2026-08-23)

The two Prologue pages that define Compass still presented `setup-verify` and `pre-ship-check` as installed slash-command examples, even though the repository's distribution status says its in-repo skill definitions do not prove equivalent runtime commands and neither command is present in the current Compass distribution.

**What changed.**

- **Runtime inventory is authoritative.** Prologue 0.3 and 0.5 now send learners to `/help` for the commands exposed by their installed plugins.
- **Reference and distribution are separated.** The orientation path no longer turns the names of reference-only playbook skills into promises about installed slash commands.
- **Version markers bumped.** README, INDEX, and the manifest now report v0.66 / 2026-08-23.

---

## v0.65 — Concierge bundle release alignment (2026-08-21)

The Playbook Concierge bundle still identified itself as v0.59 / 2026-08-07 even though its generated index already carried the v0.62 release marker. Its generator also described seven upload files where the bundle actually contains one Custom Instructions file and five Project Knowledge files.

**What changed.**

- **Release metadata aligned.** `manifest.yml` now carries v0.65 / 2026-08-21, and regenerating the bundle gives its spine, instructions, and README the same release identity as the playbook.
- **Refresh contract clarified.** The generator and bundle README now distinguish the one Custom Instructions file from the five Project Knowledge files instead of conflating them as six uploads.
- **Version markers bumped.** README and INDEX now report v0.65 / 2026-08-21 for the Concierge metadata correction.

---

## v0.64 — supported White Belt setup evidence (2026-08-22)

White Belt still required learners to invoke `setup-verify` and prove a pinned Compass version even after v0.59 established that the seven in-repo skill directories are reference definitions, not proof of commands installed through Compass. Current GitHub code searches also find no `setup-verify` distribution in `razorpay/claude-plugins` or `razorpay/agent-skills`.

**What changed.**

- **Quest W-0 is directly runnable.** W.5, W.8, Quest W-0, and H.7 now use a seven-check manual gate for Git, Node, pnpm, Claude Code, LiteLLM configuration, retired Vertex state, and a prompt round-trip.
- **Plugin evidence is explicit.** W.7 now teaches learners to distinguish a repository definition, a supported distribution, and commands discovered in the current session through `/help`.
- **Reference contract retained.** The broader ten-check `setup-verify` directory remains reviewable source material without being presented as an installed prerequisite.
- **Navigation and evidence aligned.** INDEX, the first-day diagram, course metadata, and generated Concierge material use the same supported setup contract.
- **Version markers bumped.** README and INDEX now report v0.64 / 2026-08-22.

---

## v0.63 — Concierge quick-card link integrity (2026-08-19)

The Concierge quick-card bundle rewrote parent-directory Markdown links by dropping `..` segments instead of resolving them from each card. That produced wrong hub paths for appendix pages, left H.4's H.3 reference as a missing local file, and sent every “Up to Appendix H” link to the bundle's build notes.

**What changed.**

- **Canonical hub routing.** The bundle generator now resolves local card links from their source files and uses each matching `manifest.yml` slug rather than deriving public URLs from repository folder names.
- **Source-only fallback and failure gate.** Repository files without hub routes now link to their GitHub source; links that escape the repository or point at a missing target fail the build instead of shipping silently.
- **Bundle regenerated.** `playbook-cards.md` now sends H.3, Appendix H, Appendix F, Appendix I, and Appendix N references to their real destinations.
- **Version markers bumped.** README and INDEX now report v0.63 / 2026-08-19 for the Concierge link-integrity correction.

---

## v0.62 — frontend/backend responsibility and evidence (2026-08-30)

Tech 101 said backend does the “actual work,” frontend always lives on the user's device, almost every nasty bug lives at their seam, and a refresh can localise a defect by 50%. Those absolutes give beginners a false ownership and diagnosis model.

**What changed.**

- **0A.2 now teaches responsibilities, not importance or fixed machines.** The restaurant analogy distinguishes the interactive experience from supporting services, rules, and shared data while covering server-rendered interfaces, offline-capable apps, background jobs, and local services.
- **Bug diagnosis now asks for evidence.** A copyable receipt captures the surface, action, expected and observed result, boundary evidence, scope, time, and retry result before assigning a layer or cause.
- **Navigation and metadata aligned.** Foundation indexes, the course manifest, and generated project knowledge use the corrected chapter label and outcome.
- **Version markers bumped.** README and INDEX now report v0.62 / 2026-08-30 for this Tech 101 correction.

## v0.61 — plugin package and surface proof (2026-08-13)

B.3 described a Razorpay Cowork tenant marketplace, `pack.yml`, one-click installs, and a central governance route that the canonical plugin repository does not implement. Internal support requests asking how to publish or set up Analytics Agent in Cowork show why the distinction matters: a source package in the developer marketplace is not proof that PMs or designers can use it on another surface.

**What changed.**

- **B.3 now follows the canonical repository.** The chapter teaches the current `razorpay/claude-plugins` directory, validation, Claude and Codex manifest, PR, clean-install, and invocation path instead of speculative tenant mechanics.
- **Surface claims require receipts.** A copyable matrix separates package proof from discovery, enablement, invocation, connector, refusal, and output proof on every named user surface; missing Cowork evidence stays explicitly unverified.
- **Black Belt navigation aligned.** Part A, the belt overview, INDEX, the course manifest, and generated project knowledge now use the same plugin-publishing contract.
- **Version markers bumped.** README and INDEX now report v0.61 / 2026-08-13 for this publishing-path correction.

## v0.60 — evidence-backed agent compatibility claims (2026-08-13)

Shared-skill publishing taught a clean install and one representative invocation, then left authors to infer whether that result applied to other agent clients. Internal builders are already asking whether the same skills work across clients, while the wider ecosystem is standardising cross-client skill discovery. Distribution alone does not prove equivalent behaviour.

**What changed.**

- **B.2 adds a claim-driven compatibility matrix.** Authors now hold the fixture and expected behaviour constant, test every agent named in the claim, inspect discovery, output, stop conditions, scripts, and tools, and publish `pass`, `limited`, or `unsupported` evidence.
- **Quest B-1 separates portability from adoption.** Cross-POD install receipts still prove reach; a separate compatibility receipt proves only the tested agent boundary.
- **Course metadata aligned.** `manifest.yml` carries the refreshed B.2 and Quest B-1 review dates.
- **Version markers bumped.** README and INDEX now report v0.60 / 2026-08-13 for this publishing-proof update.

## v0.59 — Align reference-skill status (2026-08-07)

- **Removed the remaining unavailable invocation** — the root README no longer tells readers to run `playbook-course` through Compass and instead routes guided reading to the index or hub.
- **Separated definitions from distribution** — Appendix C and Prologue 0.12 now label the seven in-repo skill directories as reference definitions, not proof of installed commands; current runnable-distribution questions route to `#ai-help`.

## v0.58 — Correct Playbook Concierge skill routing (2026-08-07)

- **Removed an unavailable Compass handoff** — the Concierge and root navigation no longer tell readers that the seven in-repo playbook skill definitions are installed in Compass or provide invocation guidance for commands Compass does not ship.
- **Kept the reference workflows useful** — skill summaries now explain intended behaviour while routing current distribution questions to `#ai-help`.

## v0.57 — Refresh Claude Project knowledge (2026-07-29)

- **Aligned the manifest release header** — replaced its stale v0.22-alpha / 2026-05-12 metadata with the current release and review date.
- **Regenerated the Playbook Concierge bundle** — refreshed its index, routing spine, glossary, and quick-reference cards from canonical sources so the uploaded Claude Project snapshot no longer mixes May and July guidance.

## v0.56 — Claude workspace route clarity (2026-07-23)

Repeated `#ai-help` threads from 2026-07-15 through 2026-07-23 showed selected users moving from an Enterprise/LiteLLM setup to seat-limited Claude Team access, while non-provisioned builders remained on enabled LiteLLM routes. Y.8 still taught a two-part “Enterprise knowledge versus LiteLLM routing” model, which left readers to infer that Team was either a rename or extra quota. It is neither.

**What changed.**

- **Y.8 now teaches the three current access shapes.** A copyable route check keeps existing Enterprise workspace use, separately provisioned Team access, and enabled LiteLLM routes distinct, then routes failures with redacted evidence instead of credential mixing.
- **Mirrored references aligned.** Yellow Belt navigation, Appendix E ownership, Appendix G definitions, INDEX, the course manifest, and generated curriculum metadata now use the same workspace-access vocabulary.
- **Version markers bumped.** README and INDEX now report v0.56 / 2026-07-23 for this access-path clarification.

## v0.55 — Codex fallback-policy alignment (2026-07-22)

On 2026-07-21, `#ai-help` announced that Razorpay's shared Codex trial credits were nearly exhausted, directed builders to Claude or GPT through LiteLLM, and moved already-provisioned heavy Codex users to Claude Team. Appendix D carried the immediate transition, but the tool tour, canonical setup chapter, Tool Atlas, glossary, and Day-1 card still described Codex as an approved model-cap fallback or published its former access path.

**What changed.**

- **Tool choice corrected.** Prologue 0.5, Appendix A, the glossary, and INDEX now describe Codex as an optional secondary surface only when current support guidance confirms access—not the default quota fallback.
- **Blocked-work routing aligned.** W.5 and H.7 now keep model-cap fallbacks inside enabled LiteLLM routes and reserve Codex for tasks where support explicitly confirms current access.
- **Version markers bumped.** README and INDEX now report v0.55 / 2026-07-22 for this policy-alignment sweep.

## v0.54 — product-function announcement routing (2026-07-21)

The live Slack directory listed the org-wide `#product-all` conversation channel but omitted the separate `#product-function-announcements` surface now carrying PM enablement sessions and operating announcements. Product learners scanning Appendix F could therefore miss the channel where current workshops and rollout asks are published.

**What changed.**

- **Current announcement channel added.** Appendix F now links the verified public `#product-function-announcements` channel and distinguishes its announcement-only role from `#product-all` conversation.
- **Version markers bumped.** README and INDEX now report v0.54 / 2026-07-21 for this directory correction.

## v0.53 — White Belt verification-contract alignment (2026-07-20)

Quest W-0 said there was no separate verification tool and replaced the shipped `setup-verify` skill with five manual steps. That contradicted the skill's pinned ten-check charter and the W.8 health-check lesson, so learners could submit incomplete evidence while skipping registry, certificate, plugin, Git/SSO, environment, and endpoint checks.

**What changed.**

- **W.8 made canonical.** The lesson now names the ten pinned `setup-verify` checks, gives a copyable invocation, and separates setup health from the later PR-path quest.
- **Quest W-0 aligned.** The quest now requires a complete ten-row GREEN report, shows targeted reruns, and keeps symptom-specific routes for cases where the skill cannot start.
- **Setup routes synchronized.** W.5 now labels its five commands as a smoke test rather than quest evidence; INDEX and H.7 route learners to the same ten-check skill contract.
- **Version markers bumped.** README and INDEX now report v0.53 / 2026-07-20 for the verification-contract correction.

## v0.52 — human-verified knowledge-base maintenance (2026-07-19)

The playbook's operating-principles chapter and long-form KB methodology profiles still said maintenance was near-zero, an LLM could keep every page current, and the only meaningful failure was forgetting to use the system. The newer Ops 101 recipe correctly requires source ownership, known-answer testing, a weekly lint pass, and human adjudication. The philosophical promise should match the workflow readers are asked to follow.

**What changed.**

- **The promise is now precise.** AI makes filing, linking, and linting cheaper; it does not make a knowledge base self-maintaining or self-verifying.
- **The human contract is explicit.** The copyable Prologue, Ops 101, and Appendix N recipes now verify reusable answers against authoritative sources before filing them back and adjudicate contradictions rather than letting an LLM silently rewrite history.
- **Version markers bumped.** README and INDEX now report v0.52 / 2026-07-19 for this knowledge-base reliability correction.

## v0.51 — current Opus budget-error triage (2026-07-18)

The 2026-07-17 `#ai-help` queue showed `claude-opus-4-6` and `claude-opus-4-7` in a builder's enabled-model list while LiteLLM returned `exceeded budget` for Opus 4.6. The playbook still diagnosed that exact response as a retired-model default and told readers to switch to Opus 4.8. That turns a model-cap error into unnecessary configuration churn and may move the builder to another capped frontier route.

**What changed.**

- **Budget wording corrected.** W.5, W.6, Appendix D, Appendix F, and H.7 now treat `exceeded budget for model=...` on an enabled route as a per-model cap, not proof that the route retired.
- **Fallback order corrected.** Readers check the LiteLLM usage view, move routine work to a lower-cost enabled route, distinguish total-budget exhaustion, and use the model-access path only when the route is absent or denied.
- **Version markers bumped.** README and INDEX now report v0.51 / 2026-07-18 for this support-triage correction.

## v0.50 — repository-native shared-skill publishing (2026-07-15)

The Black Belt publishing path still taught a fictional `pack.yml` bundle, SemVer tag, checksummed pinned channel, and central platform-community approval. The live `razorpay/agent-skills` repository and repeated `#devex-skills` review routing now use ordinary skill-directory pull requests, repository validation, owning-team approval for content, and DevEx review for structural changes.

**What changed.**

- **B.2 rebuilt around the current repository.** The chapter now teaches shared/team/business placement, repository-native `SKILL.md` structure, `make test` plus focused validation, owning-team review, clean `npx skills add` installation, and a copyable pre-PR checklist.
- **Quest and governance evidence corrected.** Quest B-1 now asks candidates to merge and prove adoption of a shared skill; B.16 uses the merged PR as the durable approval record and adds reviewers according to ownership and scope.
- **Related Black Belt examples aligned.** Part A, B.3, B.6, B.13–B.14, Part C, the Black Belt quest/boss-fight/badge guidance, and C.6 no longer point readers to the retired pack/pinned-channel model; `manifest.yml` now matches the touched frontmatter.
- **Version markers bumped.** README and INDEX now report v0.50 / 2026-07-15 for the publishing-workflow correction.

## v0.49 — misleading model-login error triage (2026-07-14)

Three recent `#ai-help` reports showed Claude Code selecting a default model that the user's LiteLLM key did not enable. The resulting error began with `Please run /login` even though the key was valid and the same message listed enabled routes, sending blocked builders toward an irrelevant authentication loop.

**What changed.**

- **Error order made explicit.** W.5, W.6, and Appendix D.13 now tell readers to compare `Tried to access <model>` with the enabled-model list, select an exact listed route first, and request model enablement only when an approved route is absent.
- **Escalation narrowed.** `#ai-help` remains the path for missing enrollment or an approved route that cannot be enabled, rather than the first step for every model mismatch.
- **Version markers bumped.** README and INDEX now report v0.49 / 2026-07-14 for this support-FAQ correction.

## v0.48 — reference-card support-route alignment (2026-07-11)

The H.2 Terminal and H.3 Git printable cards still told stuck learners to ask in "the program's primary support channel" even though Appendix F and H.7 now name `#ai-help` as the active routed help surface. These are stop-and-ask moments for Day-1 readers, so the card should carry the actual channel link instead of a placeholder.

**What changed.**

- **Reference-card escalation routes named.** H.2 now routes unclear terminal errors and accidental `rm` recovery to `#ai-help`; H.3 routes uncertain merge-conflict recovery there too.
- **Version markers bumped.** README and INDEX now report v0.48 / 2026-07-11 for this support-route alignment.

## v0.47 — context-window exhaustion FAQ (2026-07-09)

Recent `#ai-help` threads showed the same context-bloat failure from several angles: `Prompt is too long`, context limits after one or two prompts, and fresh sessions where `hi` already consumed a large slice of the window. The playbook taught the concept in Green Belt G.2, but Appendix D did not give support-style triage for builders who are blocked in the moment.

**What changed.**

- **Appendix D FAQ added.** D.14 documents the symptom, separates context exhaustion from LiteLLM quota/model errors, and gives the fresh-session, `/context`, plugin/MCP/hook isolation, and debug-escalation path.
- **Index summary updated.** The Appendix D index row now names the new Layer 3 context-window FAQ instead of implying all promoted entries are still Layer 0 setup items.
- **Version markers bumped.** README and INDEX now report v0.47 / 2026-07-09 for this support-FAQ addition.

## v0.46 — LiteLLM enrollment FAQ (2026-07-09)

Recent `#ai-help` threads showed a repeated Day-1 setup gap: builders can have a Claude.ai enterprise seat or a completed local setup, but still be blocked because their LiteLLM gateway account/key is not provisioned or current models are not enabled on the key. That is different from a retired-model default, a quota cap, or an expired local key.

**What changed.**

- **New setup failure mode.** W.5 now separates missing LiteLLM enrollment/model grants from retired Opus defaults and quota exhaustion.
- **Appendix D FAQ added.** D.13 documents the provisioning request, Add Models step, two-to-three-minute cache wait, Claude Code restart, direct `/model ...` selection, and usage-dashboard login path.
- **Version markers bumped.** README and INDEX now report v0.46 / 2026-07-09, the Appendix D index summary counts thirteen Layer 0 entries, and W.6's failure-mode pointer follows the renumbered quota entry.

## v0.45 — mental-model gateway diagram alignment (2026-07-07)

The Prologue §0.3 five-layer chapter had two bits of drift: the prose still described the LiteLLM gateway as routing only to Claude models, while W.6 now teaches enabled Claude/GPT/approved open-weight routes; the rendered SVG also labelled the user as Layer 5 even though the same chapter defines Layer 5 as Claude Code and Layer 1 as Files.

**What changed.**

- **Gateway wording aligned.** Prologue §0.3 now describes LiteLLM as applying current model-family policy and routing to enabled provider routes instead of hardcoding Anthropic-only routing.
- **Diagram aliases corrected.** Both `03-mental-model.svg` and the canonical `5-layer-mental-model.svg` now use the same Layer 1–5 ordering as the chapter text and ASCII diagram.
- **Version markers bumped.** README and INDEX now report v0.45 / 2026-07-07 for this mental-model correction.

## v0.44 — open-weight quota wording (2026-07-06)

The 2026-07-06 `#ai-help` queue clarified the quota model one notch further: each engineer has a monthly budget with per-model caps for frontier models, while open-weight models such as Kimi, Qwen, and DeepSeek draw from the overall budget without per-model caps. The v0.43 wording correctly depinned dollar amounts, but overgeneralised sublimits to OSS routes.

**What changed.**

- **Open-weight fallback wording corrected.** W.5, Appendix D, Appendix F, and H.7 now distinguish frontier-model caps from open-weight models that draw from the overall LiteLLM budget.
- **Total-budget caveat preserved.** The fix still says another gateway model or personal Claude Max plan will not bypass total-budget exhaustion.
- **Version markers bumped.** README and INDEX now report v0.44 / 2026-07-06 for this quota-wording correction.

## v0.43 — policy-managed LiteLLM cap wording (2026-07-05)

The 2026-07-05 `#ai-help` queue showed a builder's visible spend limit changing from `$100` to `$50` to `$20`; support clarified that per-model caps and total monthly budgets are centrally managed and can change based on platform policy or overall spend. The playbook should teach Day-1 builders to trust the gateway error and route business blockers, not treat one week's dollar amount as a durable entitlement.

**What changed.**

- **Quota wording depinned.** Prologue §0.3, W.5, Appendix D, Appendix F, and H.7 now describe current caps as LiteLLM-managed policy values rather than fixed promise amounts.
- **Escalation path preserved.** The fix still distinguishes model-family caps from total-budget exhaustion and keeps manager-approved `#ai-help` exception review as the blocker path.
- **Version markers bumped.** README and INDEX now report v0.43 / 2026-07-05 for this quota-language correction.

## v0.42 — LiteLLM total-cap clarification (2026-07-03)

The 2026-07-03 support thread clarified that the `$750` LiteLLM total budget is enforced across all gateway models, including OSS routes like `glm-5p2`; a personal Claude Max plan is not a bypass for Razorpay's gateway cap. The prior wording correctly taught model-family fallbacks, but it still implied OSS was separate enough to try after total `Budget=750.0` exhaustion.

**What changed.**

- **Quota mental model corrected.** Prologue §0.3, W.5, Appendix D, Appendix F, and H.7 now distinguish model-family caps from total LiteLLM budget exhaustion.
- **Fallback wording narrowed.** Sonnet/Codex/OSS fallback advice now applies to model-family caps; total-budget exhaustion routes to reset or manager-approved `#ai-help` exception review.
- **Version markers bumped.** README and INDEX now report v0.42 / 2026-07-03 for this quota-guidance correction.

## v0.41 — diagram inventory count alignment (2026-07-02)

The first-read inventory still claimed twelve signature/theme-aware SVG diagrams even though the diagram directory documents nine signature diagrams, with two legacy alias SVGs kept only so older chapter references continue to resolve. The drafted-content inventory should match the repository shape instead of inflating the visual surface.

**What changed.**

- **README inventory corrected.** The repository layout now says `diagrams/` contains nine signature SVG diagrams plus two legacy aliases.
- **What's Shipping aligned.** Prologue §0.12 now reports nine signature SVG diagrams, two legacy aliases, and seven Excalidraw companions.
- **Version markers bumped.** README and INDEX now report v0.41 / 2026-07-02 for this inventory-count cleanup.

## v0.40 — retired Opus default cleanup (2026-07-02)

The 2026-07-01 support queue showed repeated `exceeded budget for model=claude-opus-4-6` errors after Opus 4.6/4.7 were retired. W.5, W.6, Appendix D, Appendix F, and H.7 still carried the old Opus default in settings snippets or troubleshooting rows, which could teach a new builder to copy the stale model back into config.

**What changed.**

- **Setup snippets corrected.** W.5 and H.7 now show `ANTHROPIC_DEFAULT_OPUS_MODEL` as `claude-opus-4-8`.
- **Troubleshooting rows aligned.** W.5, W.6, Appendix D, Appendix F, and H.7 now distinguish retired Opus defaults from real model-family or total-budget caps.
- **Version markers bumped.** README and INDEX now report v0.40 / 2026-07-02 for this model-default cleanup.

## v0.39 — model-wise usage-limit guidance (2026-06-30)

The support surface changed from a single shared-budget explanation to model-wise limits: the 2026-06-30 product-function announcement says code usage should go through LiteLLM in the CLI with a $750 total cap, Opus/Sonnet/GPT sublimits, and OSS models treated separately. The previous FAQ still implied that every gateway model switch was useless once quota pain appeared, which is too coarse for Day-1 triage.

**What changed.**

- **Prologue and W.5 updated.** The mental model and canonical setup chapter now distinguish model-family sublimits from total LiteLLM `Budget=750.0` exhaustion and point routine work toward Sonnet, Codex, or enabled OSS instead of automatic quota bumps.
- **Appendix D and H.7 aligned.** The known-issues FAQ and Day-1 quick reference now carry the same model-wise-limit wording and cite the 2026-06-30 support/announcement evidence.
- **Version markers bumped.** README and INDEX now report v0.39 / 2026-06-30 for this quota-guidance refresh.

## v0.38 — dead maintainer-artifact cleanup (2026-06-30)

`CONTRIBUTING.md` and `slugs.yml` still referenced two root-level maintainer artefacts, `RESEARCH-BRIEF.md` and `V0.4-CLEANUP-PLAN.md`, that are no longer present in the repository. That left contributors with a broken source-of-truth link and left the slug map advertising internal pages that cannot resolve.

**What changed.**

- **Maintainer guidance corrected.** `CONTRIBUTING.md` now says the original research brief was folded into the maintainer manual, roadmap, and chapter set instead of pointing at a missing file, and it names the seven review principles consistently.
- **Directory layout corrected.** The sample root tree no longer lists `RESEARCH-BRIEF.md`, and the roadmap description now matches the current v1.0 path wording.
- **Slug map cleaned.** `slugs.yml` no longer advertises `research-brief` or `v0.4-plan` entries whose targets are absent.
- **Version markers bumped.** README and INDEX now report v0.38 / 2026-06-30 for this maintainer-artifact cleanup.

## v0.37 — setup-verify auth command alignment (2026-06-30)

The setup-verify skill docs still referenced a stale `claude code login --plan=program` command family even though the current Claude CLI exposes authentication under `claude auth`. A Day-1 reader following the skill's Check 2 fix would copy a command the live CLI does not support.

**What changed.**

- **Check 2 one-line fix corrected.** `skills/setup-verify/one-line-fixes.md` now uses `claude auth login --sso` and `claude auth logout && claude auth login --sso`.
- **Worked output and tests aligned.** `output-shape.md` and `test-cases.md` now use the current `claude auth status --text` probe and the same auth-login fix.
- **Version markers bumped.** README and INDEX now report v0.37 / 2026-06-30 for this setup-verify command correction.

Stacks on #26 (`docs/cron-2026-06-29-login-command-faq`) because that in-flight PR already clarifies the shell-vs-session login command path.

## v0.36 — Shell login-command FAQ (2026-06-29)

Recent onboarding-support threads show a repeated Day-1 confusion: builders see `/login` in Claude Code output and run `claude /login` from the terminal, which produces `Unknown skill: login`. Support fixes converged on the same distinction: start Claude Code with `claude` and follow the in-session/browser login flow; use `claude auth logout` / `claude auth login` only when an editor session remains stuck.

**What changed.**

- **Appendix D FAQ added.** D.11 now documents the `Unknown skill: login` symptom, diagnosis, standard setup-script fix, and VS Code auth-refresh fallback.
- **W.5 canonical setup clarified.** The install chapter now says not to run `claude /login`, adds failure mode #8, and keeps the verification snippet aligned.
- **Quest W-0 clarified.** The agent-mode step now distinguishes an in-session `/login` prompt from the wrong shell command.
- **Version markers and index summary bumped.** README and INDEX now report v0.36 / 2026-06-29, and Appendix D's index summary counts the two promoted setup FAQs.

Stacks on #25 (`docs/cron-2026-06-28-native-binary-faq`) because the in-flight FAQ stack already touches Appendix D.

## v0.35 — LiteLLM shared-budget FAQ clarification (2026-06-27)

Recent `#ai-help` threads show a repeated Day-1 confusion: builders who hit `ExceededBudget` expect Kimi, DeepSeek, GPT, or other LiteLLM gateway models to keep working because those are not Claude models. Support answers consistently that the $750 cap is enforced on the LiteLLM key across gateway-backed models; switching models inside the exhausted key does not bypass the cap.

**What changed.**

- **Appendix D FAQ clarified.** D.6 now states that Kimi, DeepSeek, GPT, and other gateway models share the same LiteLLM budget and that exceptions require visible business context plus manager approval.
- **W.5 and H.7 kept aligned.** The canonical setup chapter and Day-1 card now carry the same shared-budget warning in their common-failure rows.
- **Version markers bumped.** README and INDEX now report v0.35 / 2026-06-27 for this support-FAQ pass.

Stacks on #23 (`docs/cron-2026-06-26-h7-index-card`) because the in-flight stack already bumped the root version markers to v0.34.

## v0.34 — Day-1 reference-card index alignment (2026-06-26)

Appendix H.7 shipped in v0.23 and is listed in Appendix H itself, but the root README still counted six quick-reference cards and the Master Index Appendix H summary only listed H.1 through H.6. A Day-1 reader scanning the index could miss the printable setup card even though the card is the fastest path to install commands, channels, contacts, and common failures.

**What changed.**

- **README inventory corrected.** The drafted-content summary now counts seven quick-reference cards.
- **Master Index Appendix H completed.** The cross-cutting references section now links H.7 alongside H.1–H.6.
- **Version markers bumped.** README and INDEX now report v0.34 / 2026-06-26 for this reference-card alignment pass.

Stacks on #22 (`docs/cron-2026-06-25-shipped-surface-tense`) because that in-flight PR already bumped the root version markers to v0.33.

## v0.33 — Shipped-surface future-tense cleanup (2026-06-25)

Two reader-facing orientation lines still described shipped surfaces as future or planned: Prologue §0.8 called the HTML hub search surface future-tense, and the Green Belt Part C overview labelled Black Belt as planned even though the Master Index and generated curriculum mark it drafted.

**What changed.**

- **Reference-mode guidance corrected.** Prologue §0.8 now points readers at the live HTML hub search surface.
- **Green-to-Black handoff corrected.** The Part C guardrails overview now links to drafted Black Belt instead of calling it planned.
- **Version markers bumped.** README and INDEX now report v0.33 / 2026-06-25 for this shipped-surface cleanup.

## v0.32 — Playbook-course drafted-belt routing (2026-06-24)

The playbook-course skill still carried its original v0.8 White/Yellow-only guardrail even though generated `curriculum.json` now marks Green, Black, and Council as drafted. That stale guardrail would tell a learner to come back instead of walking drafted belt content that the curriculum already contains.

**What changed.**

- **Runtime rule corrected.** `skills/playbook-course/SKILL.md` now treats `curriculum.json` status as the source of truth for whether a belt can be walked.
- **Maintainer notes and acceptance tests corrected.** The skill README and test cases now cover drafted-belt progression after Yellow instead of expecting Green Belt deferral.
- **Version markers bumped.** README and INDEX now report v0.32 / 2026-06-24 for this skill-routing pass.

## v0.31 — Archival plan-link cleanup (2026-06-23)

The changelog and Excalidraw companion README still pointed at root-level `V0.*` planning files that are not present in the repository. Those stale references made old release notes and illustration re-authoring guidance look clickable when the targets had already been removed.

**What changed.**

- **Broken archival links removed.** The v0.23 changelog entry now names the planning artefact as historical context without linking to a missing file.
- **Pre-v0.20 footer corrected.** The changelog no longer sends readers to absent root-level plan files.
- **Excalidraw re-authoring guidance corrected.** The companion README now tells maintainers to use the committed SVGs as the source shape instead of a missing `V0.21B-EXCALIDRAW-PLAN.md`.
- **Version markers bumped.** README and INDEX now report v0.31 / 2026-06-23 for this broken-link cleanup.

## v0.30 — Appendix K status alignment (2026-06-22)

The v0.25 status-marker pass reclassified Appendix K as the drafted root changelog, but three Prologue orientation chapters still treated K as missing or as a future tool-landscape appendix. That made the first-read path contradict the Master Index and sent tool-curious readers away from the actual Tool Atlas.

**What changed.**

- **Tool Tour cross-reference corrected.** Prologue §0.5 now points comparison-curious readers to Appendix A, the drafted Tool Atlas, instead of future-tense Appendix K.
- **Reader guidance corrected.** Prologue §0.8 now names Appendix M as the planned appendix and calls Appendix E a deliberate skeleton, matching the Master Index.
- **What's Shipping corrected.** Prologue §0.12 now lists Appendix K as the drafted changelog and leaves only Appendix M in the still-planned bucket.
- **Version markers bumped.** README, INDEX, and affected manifest rows now report v0.30 / 2026-06-22 for this status-alignment pass.

## v0.29 — SVG Vertex-label cleanup (2026-06-21)

The v0.24 post-Vertex sweep updated the Prologue 0.3 prose and W.5/H.7 failure-mode text, but two committed diagram surfaces still showed the retired path: the 5-layer SVG labelled the LLM gateway as "Vertex AI", and the White Belt journey illustration still told readers to run `gcloud auth application-default login`.

**What changed.**

- **5-layer mental-model SVGs corrected.** The source diagrams and committed hub copies now label Layer 2 as `LiteLLM gateway · Anthropic API · policy`, matching Prologue 0.3 and G.23.
- **White Belt journey illustration corrected.** The hand-drawn source, generated hub copy, and generator script now show the real detour: stale Vertex env vars → remove Vertex env vars.
- **Version markers bumped.** README and INDEX now report v0.29 / 2026-06-21 for this diagram-staleness pass.

## v0.28 — LiteLLM usage-cap guidance refresh (2026-06-20)

Recent support threads show the LiteLLM per-builder cap is now $750 and the LiteLLM gateway is the source of truth for Claude Code usage, not the separate claude.ai usage page. The playbook still described the v0.23-era ~$100 cap and implied that quota bumps were routine.

- **Usage-cap amount corrected.** W.5, Appendix D, H.7, and Prologue §0.3 now name the current $750 LiteLLM cap instead of the old $100/month figure.
- **Source-of-truth clarified.** The cap guidance now tells readers to trust LiteLLM `ExceededBudget` errors over claude.ai usage-page numbers, and to route exceptions through `#ai-help` with manager approval rather than assuming a bump is automatic.
- **Version markers bumped.** README and INDEX now report v0.28 / 2026-06-20 for this quota-guidance pass.

## v0.27 — Index and curriculum label alignment (2026-06-17)

Reader-facing TOC rows and generated course metadata still carried older labels after the underlying chapters had moved on. The load-bearing stale pieces were the retired Vertex/gcloud setup labels; regenerating the course curriculum also brought an older Y.1 Tool Atlas metadata row back into sync with its chapter frontmatter.

- **White Belt index and course metadata corrected.** W.4 now names MyAccess, the LiteLLM key, SSO, and proxy trust; W.6 now describes the LiteLLM gateway instead of "what Vertex does." W.4's time budget now matches the chapter frontmatter.
- **Quest W-0 summary aligned.** The Master Index now mirrors the actual five-step Quest W-0 verification flow and routes stuck builders to `#ai-help`.
- **G.23 TOC labels corrected.** The Master Index, Green Belt overview, Part C guardrails overview, manifest, and course curriculum now match the current G.23 title: every model call routes through LiteLLM; Vertex is only a historical migration note inside the chapter.
- **Quest W-0 detour label corrected.** The first-day map caption now names stale Vertex env vars as the failure shape instead of suggesting `gcloud` auth is still required.
- **Course curriculum regenerated.** `skills/playbook-course/curriculum.json` was regenerated from `manifest.yml`, including the existing Y.1 Tool Atlas title, time budget, and outcome from the chapter frontmatter.

## v0.26 — Active support channel rollover (2026-06-16)

`#claude-onboarding-support` was archived on 2026-05-16 with instructions to log further support in `#ai-help`. The playbook still routed Day-1 setup, access, quota, gateway, and stale-row reports to the archived channel. This pass updates active reader-facing escalation paths to `#ai-help` while leaving historical changelog references intact.

- **Support-channel references updated.** White Belt setup/auth/gateway chapters, the Day-1 quick reference, Appendix D/F, Prologue support references, setup-verify fixes, and generated hub fallback copy now point to `#ai-help`.
- **Appendix F directory corrected.** The setup/access row now names `#ai-help` as the active successor to archived `#claude-onboarding-support`, removes the duplicate general `#ai-help` row, and records the archive handoff evidence.
- **Version markers bumped.** README and INDEX now report v0.26 / 2026-06-16 for this channel-rollover pass.

## v0.25 — Status-marker accuracy and version-stamp purge (2026-05-29)

A broader correctness sweep after v0.24. Many chapters carried inline version stamps ("drafted in v0.9", "Part B lands in v0.10", "the v0.5 page") and several appendix headers in `INDEX.md` were still tagged `[drafted skeleton]` or `[planned]` long after those appendices had been fully written. A reader landing on the Green Belt index today would see "Part B drafted in v0.10" and reasonably wonder which version they were on; a reader scanning the appendix TOC would see "Appendix K [planned]" while the changelog file it points at is actively maintained. Status markers must mean something.

**What changed.**

- **`INDEX.md` status markers corrected.** Appendices A, B, C, D, K, and L re-tagged `[drafted]` to match reality. F re-tagged `[drafted]` (it's a live directory, not a skeleton). E remains `[drafted skeleton]` because its frontmatter and body both still acknowledge that role-to-person assignments live in the program tracker. The status-marker definition itself was rewritten from "readable in v0.22" to a generic definition.
- **Green Belt overview chapters** (`belts/03-green/README.md`, `a-craft/README.md`, `b-practices/README.md`, `c-guardrails/badge.md`, `b-practices/quest-G2-greenfield-crossover.md`, `c-guardrails/boss-fight-GB-double-ship.md`) — every "drafted in v0.9 / v0.10 / v0.11" and "lands in v0.11" stamp removed; outdated "Parts B and C have not landed yet" guidance removed.
- **Black Belt overview chapters** (`belts/04-black/README.md`, `a-platform/README.md`, `b-craft/README.md`, `a-platform/quest-B1-publish-an-internal-plugin.md`, `a-platform/B05-multi-agent-orchestration.md`) — every "drafted in v0.13/14/15" stamp removed; "Next: Part B lands in v0.14" navigation footer fixed to point at the actual Part B README.
- **Appendices A, B, C** — "v0.5 page", "v0.5 skeleton", and per-skill "Drafted as a runnable skill in v0.18 / v0.12" stamps removed.
- **Prologue 0.1, 0.3, 0.4, 0.8, 0.10, 0.12** — `[coming]` references that now point at drafted content (Council, Appendix M strategy, Green/Black Belt, Appendix L, W.3) replaced with real links. `0.8` rewritten to acknowledge that the marker is rare now. `0.12` un-pinned from v0.23 to read as the current-version chapter.
- **`foundation/ops-101/README.md` and `03-triage-automations.md`** — Appendix I templates `[coming]` references replaced with real links.
- **`belts/04-black/c-org/B14-writing-an-ai-rfc.md`** — Appendix I `[planned]` reference replaced with a real link to the RFC template that has shipped.
- **`appendices/E-roles-and-forums/README.md` and `INDEX.md`** — "Vertex billing owner" row updated to "LiteLLM gateway owner" to match the post-March-2026 model path.
- **`case-studies/README.md`** — "empty at v0.19" stamp removed.
- **`README.md` and `INDEX.md`** — version bumped to v0.25; README's "drafted skeletons" footer corrected to reflect that only E and F are now skeletons.

No new chapters. No structural changes. The polish baseline holds.

## v0.24 — Post-Vertex correctness sweep (2026-05-29)

A targeted correctness pass after a fresh-eyes review surfaced load-bearing chapters that still described the pre-March-2026 Vertex routing path. The W.5/H.7 v0.23 rewrite committed to the LiteLLM gateway as the canonical model path, but several chapters that frame the mental model still pointed at Vertex/gcloud. Readers were forming a wrong model of Layer 3 on day one — and `403 PERMISSION_DENIED` from stale Vertex env vars is the single most common setup error in `#claude-onboarding-support` right now.

**What changed.**

- **Prologue §0.3 — The 5-Layer Mental Model** rewritten so Layer 3 is the LiteLLM gateway, with an explicit migration callout at the top. ASCII diagram, layer-by-layer description, debug examples, and closing summary all updated. Replaces the `gcloud auth application-default login` reflex with the setup-script re-run.
- **Prologue §0.5 — Tool tour** updated where Claude Code, Claude.ai, and the "why Claude" framing referenced Vertex.
- **Prologue §0.11 — Safety brief** updated the WIP-code-sharing line to reflect the gateway path.
- **Prologue §0.12 — What's shipping** rewritten from a v0.7 status report (Green/Black "not drafted yet", "private hosted deployment not done") to a v0.23 status report that matches reality: all belts drafted, hub live at razorpay.github.io/ai-playbook, the version history in CHANGELOG.md, the roadmap in ROADMAP.md.
- **W.4 — Your auth setup** rewritten to name the five real auth layers (Google SSO, MyAccess, Claude.ai SSO, LiteLLM key, Zscaler) instead of the abstract "program-pinned" framing, with the explicit "what to remove from `~/.bashrc`" guidance for Vertex leftovers.
- **W.6 — The LLM Gateway** rewritten to name LiteLLM, the gateway URL, and the three concrete jobs the gateway does. Failure modes link to the canonical W.5 list rather than restating them.
- **G.23 — The LLM proxy** title, intro, diagram, and closing references updated to reflect that the upstream is Anthropic API (post-migration); the substantive education (four jobs, debugging the proxy, what to share when it's the friction) is unchanged.
- **Appendix D — Known Issues + FAQ** promoted from a drafted skeleton to nine real entries seeded from the seven W.5 failure modes plus two recurring shapes (`command not found: claude`, Zscaler cert errors). Each entry follows the documented format with symptom, diagnosis, copy-pasteable fix, references.
- **Appendix G — Glossary** updated the Vertex entry to flag the migration and point to W.4/W.6.
- **`setup-verify` skill** Check 5 rewritten from "gcloud + Vertex auth" to "No stale Vertex environment variables" (the right thing to verify on the new path); Check 6 renamed from "LiteLLM proxy" to "LiteLLM gateway"; the three example output tables in `output-shape.md` and the README example all updated; `one-line-fixes.md` Check 5 rewritten with the actual rc-file cleanup commands.

No structural changes. No new chapters. No content moved. The v0.20 polish baseline holds.

## v0.23 — Readability & first-read experience (2026-05-13)

A targeted UX pass after a brutal fresh-eyes review surfaced three load-bearing problems: the front door was the wrong shape (Master Index opened with changelog noise), the action pages didn't contain their actions (W.5 and Quest W-0 told readers to "use the program-pinned setup path" without ever showing it), and the directory pages didn't contain the directory (Appendix F and Meet The People described purposes without naming channels or people).

**What changed.**

- **W.5 — Installing the stack** rewritten with the canonical two-step install (MyAccess + the `curl -fsSL https://get-claude.dev.razorpay.in/setup.sh | bash` script), the `~/.claude/settings.json` shape, the five-step verification, and the seven common failure modes drawn from `#claude-onboarding-support` thread analysis.
- **Quest W-0 — Turn GREEN** rewritten as a literal five-step verification sequence with the actual commands and per-step GREEN/YELLOW/RED conditions cross-referenced to W.5 failure modes.
- **Appendix F — Slack Channels** rewritten as a live directory with twenty-plus named channels organised by purpose (setup, AI community, design, platform/devex, wider product context, exploration). Each row has handle, purpose, owner, first-response expectation, dated.
- **§0.6 — Meet the people** rewritten with named role-holders dated 2026-05-13 (names since replaced with role language; holders live in the program tracker), plus a new "playbook author / curator" role. Roles stay durable.
- **Appendix H.7 — Day-1 quick reference** is a new printable card that consolidates the install commands, the top channels, the people to DM, the common failure modes, and the pinned URLs onto a single page. Back-linked from W.5, Quest W-0, and Appendix F.
- **Homepage** rewritten with one primary CTA ("Start the journey" → Prologue welcome) and one secondary text link ("Just want the TOC" → Master Index). Added a "Day 1 — three steps in this order" callout above the belt ladder pointing at self-assessment, Tech 101 chapter 1, and W.5.
- **404 page** is now a custom Starlight splash with three suggested entry-points (Tech 101 ch.1, Foundation, Master Index), the search bar, and a one-line apology.
- **Master Index** itself rewritten from a version-changelog-as-front-door into an intent-based jump table. The version history moved here.
- **`{#slug}` rendering bug** on the homepage fixed by removing the explicit heading-id syntax (Starlight's auto-slugger handles it).
- **Site-wide placeholder substitution sweep** — 18 references to "the program's flagship channel" / "the design-system channel" / "the infrastructure channel" / "the celebrations channel" replaced with real handles across Prologue, Foundation, Yellow Belt, Green Belt, Black Belt, and the setup-verify skill.

The Tier 1 plan that defined this pass was `V0.23-READABILITY-PASS-PLAN.md`; that archival planning file is not carried in the current repository.

## v0.22 — UX-tightening pass (2026-05-12)

A targeted UX pass after a real browse-through. Belt-ladder hero arrows now point UP (matching the progression direction). The pre-ship-check six-layer gate had a rotated callout that overlapped the GREEN-column status labels — removed; the subtitle and the footer key carry the meaning. The RFC state machine's "approver decides ACCEPT/REJECT" labels were drifting on top of their own paths — repositioned for clear separation. The homepage was collapsing on itself: Foundation and Council each appeared in two sections ("Find your starting point" plus "Above/Before the belts"). The two duplicate sections are gone; the curriculum is now one unified six-stop ladder (Foundation → White → Yellow → Green → Black → Council), each entry a single line so the sidebar does not get echoed beside it.

## v0.21b — Hand-drawn companion illustrations (2026-05-09)

Seven hand-drawn-style companion illustrations land in `excalidraw/` — the Tier-2 visual layer to the Tier-1 signature SVGs from v0.21. The illustrations cover the Origin Story (Prologue §0.2), the Boss Fight B-B month timeline, office hours (B.12), the embedded sprint week (B.13), inbox triage before/after (Ops 101 §0B.3), the White Belt first-day map (Quest W-0), and a 2×2 grid of RFC anti-patterns (B.14). The two-tier visual language (polished SVG for identity and reference; hand-drawn for narrative and walkthrough) is documented in `excalidraw/README.md`. The initial cut was generated by `scripts/generate-handdrawn-svg.py` (rough.js-inspired perturbations); each file can be replaced with a hand-drawn Excalidraw sketch later without changing any chapter reference.

## v0.21 — Signature diagrams (2026-05-08)

Nine theme-aware SVG diagrams ship with a shared design language (system font stack, `currentColor` primary geometry, five identity colours for belts, GREEN / YELLOW / RED status colours). The belt ladder is the new homepage hero. The 5-layer mental model and the 9-layer Enablement Stack were refreshed against the new language. New diagrams cover the three pillars (G.1), certification flow (Appendix L), design-to-code pipeline (G.15), memory layers (B.8), the RFC state machine (C.3), and the pre-ship-check six-layer gate (G.26). Each diagram lives in `diagrams/`; the design language is documented in `diagrams/README.md`. ASCII originals stay below the SVGs as fallbacks for Markdown viewers that don't render SVG.

## v0.20 — Polish pass (2026-05-06)

A targeted polish pass across pre-v0.16 chapters applied the v0.16 Council voice as the consistency anchor. Em-dash density dropped substantially in Foundation (26.8 → 16.4 per file), Prologue (24.8 → 19.4), Green Belt (19.6 → 15.6), Black Belt (25.4 → 19.8), and Appendices (20.6 → 13.1). Placeholder phrases of the "the program's primary X" shape were rewritten to cleaner role-language. Two polish scripts (`scripts/polish-detector.py` and `scripts/polish-substitute.py`) are committed so maintainers can re-run the sweep when new content lands. The chapters' substance is unchanged; the form is more consistent.

---

Pre-v0.20 history is summarised in the entries above. The version-prefixed planning files that originally captured those scopes are not carried in the current repository.

---

*Cadence: changelog entry per release. Maintained by the playbook author — see [§0.6 Meet the people](./prologue/06-people-and-pocs.md).*
