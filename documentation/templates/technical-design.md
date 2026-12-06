<!-- Technical design: explains how a system will work and why, before or while it's built. Decisions with their
     trade-offs matter more than completeness. Diagrams: ../diagrams.md. -->

# [System or feature] technical design

Status: [Draft / Agreed / Superseded] · Author: [Name] · Reviewers: [Names] · Date: [date]

## The problem

[What needs to work, for whom, and what makes it hard. Numbers if you have them, with their source.]

## Goals and non-goals

- **Goals:** [what this design must achieve]
- **Non-goals:** [what it deliberately doesn't do]

## The design

[How it works, in plain words first.]

```mermaid
flowchart LR
  A[Client app] -->|books| B[Booking service]
  B -->|stores| C[(Database)]
  B -->|queues| D[Reminder worker]
```

*Figure 1. [What the diagram shows.]*

### [Part 1]
[Responsibility, interfaces, data it owns.]

### [Part 2]
[…]

## Data

| Entity | Key fields | Owned by | Kept for |
|---|---|---|---|
| [Appointment] | [id, patient, time, status] | [Booking service] | [How long, and why] |

## Decisions

| Decision | Options considered | Chosen | Why |
|---|---|---|---|
| [e.g. Reminder delivery] | [SMS provider A, B; email only] | [A] | [Reason, including cost and risk] |

## Risks and open questions

- [Risk], [mitigation].
- [Open question], [who decides, by when].

## Security and privacy

[Personal data handled, where it's stored, who can see it, how access is controlled and logged.]

## Rollout

[How it's released, how it's tested, how to roll back.]
