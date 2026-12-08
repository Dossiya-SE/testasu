# Solar + STEM AI — Sustainable Education Technology Prototype

## Scientific abstract

**Scope and maturity:** Sustainable education technology · product prototype.

Explores the intersection of solar-energy availability and digital STEM learning through a web interface. Energy balance, storage dynamics, and learning-state models frame future investigation; the current artifact implements the interface, not a validated intervention or measured educational impact.

## Physical + digital mathematics

```math
E_{PV}=\int P_{PV}(t)\,dt,
\qquad
E_{t+1}=E_t+\eta_cE_{ch}-E_{dis}/\eta_d.
```

Here $E_t$ is stored energy; dimensionless state of charge is $SOC_t=E_t/E_{\mathrm{cap}}$ for fixed capacity. A conceptual learning-state model can be written as

```math
z_{t+1}=F(z_t,content_t,feedback_t),
```

but the current repository implements the **interface**, not a validated learning-state estimator.

## Implemented software

`app/ + components/ + TypeScript + responsive UI + metadata/SEO + animation + package-defined build/test tooling`

## What it does not prove

The interface contains counters such as **250+ lamps**, **20+ testers** and a **1,000-student goal**. Until linked to auditable records, the first two are treated as **prototype presentation content** and the last as a goal—not observed program outcomes.

A causal impact estimate requires a defined population, outcome and intervention, e.g. the average potential-outcome contrast

```math
\Delta=\mathbb E[Y(1)-Y(0)],
```

Its identification requires a justified study design and assumptions; the observed difference between intervention and comparison groups is not automatically causal. Document baseline, sample, follow-up, attrition and confounding.

## Software gate

```bash
pnpm install
pnpm dev
pnpm build
pnpm test
```

Production-grade evidence should additionally expose lint, type-check, accessibility, responsive and deployment smoke-test results.

## Field-validation gate

**technical feasibility → adoption → learning efficacy → operational sustainability**

Potential evidence: lamp runtime, charge cycles, uptime, sessions, assessment change, failure/repair rate, cost per active learner, retention and user feedback.
