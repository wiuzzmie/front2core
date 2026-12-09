# Fact check: "Reading a basic architecture diagram" (Week 2, Lesson 3)

- **Checked:** 2026-12-08
- **Method:** sources were read **before** writing; each claim in the draft was then compared
  against them.
- **Lesson files:** `src/content/lessons/week-02/reading-architecture-diagrams/en.js` and `ms.js`

## Sources read

| # | Source | URL |
|---|---|---|
| A | C4 model: home | https://c4model.com/ |
| B | C4 model: Container diagram | https://c4model.com/diagrams/container |
| C | C4 model: Container (abstraction) | https://c4model.com/abstractions/container |
| D | C4 model: Notation | https://c4model.com/diagrams/notation |
| E | C4 model: System context diagram | https://c4model.com/diagrams/system-context |
| F | C4 model: Dynamic diagram (read, not cited) | https://c4model.com/diagrams/dynamic |

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| C4 model created by Simon Brown; hierarchical "zoom levels" | A: "official website… written by its creator Simon Brown"; "hierarchical diagrams - system context, containers, components, and code" | ✅ |
| System context: system as a box with users and other systems; for everyone | E: "your system as a box in the centre, surrounded by its users and the other systems"; audience "Everybody, both technical and non-technical" | ✅ |
| Container diagram: applications and data stores and how they communicate; for developers, architects, ops/support | B: "a container is an application or a data store"; "how the containers communicate"; audience list | ✅ |
| Container ≠ Docker; something that must be running for the system to work | C: "Not Docker! … a container is something that needs to be running in order for the overall software system to work" | ✅ |
| React SPA, Node.js app and databases are containers | C: "Client-side web application… Server-side web application… a Node.js application… Database" | ✅ |
| Every diagram should have a title and a key/legend | D: "Every diagram should have a title…"; "Every diagram should have a key/legend" | ✅ |
| Element type, description, technology | D: type "explicitly specified", "short description", "technology explicitly specified" | ✅ |
| Arrows unidirectional and labelled, avoid single words like "Uses"; protocols between containers | D: "Every line should represent a unidirectional relationship… avoiding single words like, 'Uses'"; "technology/protocol explicitly labelled" | ✅ |
| Container diagrams say little about deployment; use deployment diagrams per environment | B: "says very little about deployment aspects… Deployment information is better captured via one or more deployment diagrams, one per environment" | ✅ |
| Dynamic/sequence diagrams show a feature step by step with numbered steps | F: "numbered interactions to indicate ordering"; sequence style | ✅ |
| Arrows usually show who calls whom; responses not drawn separately | Common convention; D says label must be consistent with "direction and intent (e.g. dependency or data flow)" | ℹ️ Hedged with "usually" |
| Real diagrams are often incomplete/outdated | General practice | ℹ️ Generalisation |

## Illustrative content (invented, labelled in the lesson)

The Book Shop container diagram, the "place an order" walkthrough and the food delivery diagram.

## Outcome

No corrections needed.
