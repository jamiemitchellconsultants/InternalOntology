---
date: 2026-12-03
slug: chore-license-the-ontology-kit-under-mit
title: "chore: license the ontology kit under MIT"
summary: "License the kit under MIT, the same licence as Narrative and pencils-down, so the three tools that `/init-repo` installs together carry the same terms. The copyright line matches Narrative's."
kind: product
status: accepted
sequence: 2026-12-03T08:29:19.000Z
evidence: "https://github.com/jamiemitchellconsultants/InternalOntology/pull/207; merge commit 06d1aabee13015a21fc962b14d733f181e1e27dc"
---

## Context

The repository was public with no licence, so by default nobody else had permission to use, copy or modify it. It is linked from the Pencils Down launch article and the Pencils Down README, which both send readers here, and its sibling repositories, Narrative and pencils-down, are already MIT.

## Decision

License the kit under MIT, the same licence as Narrative and pencils-down, so the three tools that `/init-repo` installs together carry the same terms. The copyright line matches Narrative's.

## Consequences

Anyone may use, copy, modify and redistribute the kit, including commercially, provided the notice is kept. Contributions made before this change were all by the owner, so no other contributor's consent is needed. `package.json` stays `private`: the licence field records the terms without publishing to npm.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
