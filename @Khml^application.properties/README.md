# Web4App Aura - SCTM Dashboard

A compact, text-first dashboard for comparing Web4App Aura modules by influence, teleportation risk, and execution priority.

## Scoring model

- **I_n (influence):** weighted impact score from `0` to `100`
- **R_t (teleportation risk):** dependency or bottleneck risk from `0` (lowest) to `1` (highest)
- **S_m (dynamic score):** priority score calculated as `I_n x (1 - R_t)`

| Score | Range | Meaning |
|:--|--:|:--|
| **High** | `> 60` | Prioritize now |
| **Medium** | `40-60` | Schedule after high-priority work |
| **Low** | `< 40` | Monitor or improve before prioritizing |

> Legend: `RISK = low to high` | `SCORE = low to high`

## Module scores

| Module | I_n | Influence | R_t | Risk | S_m | Priority score | Status |
|:--|--:|:--|--:|:--|--:|:--|:--|
| **Nodes** | 90 | 90/100 | 0.20 | 20% | **72.0** | 72/100 | 🟩 High |
| **Quantum Activity** | 85 | 85/100 | 0.30 | 30% | **59.5** | 60/100 | 🟨 Medium |
| **XLSL Sheets** | 70 | 70/100 | 0.35 | 35% | **45.5** | 46/100 | 🟨 Medium |
| **Dimensions** | 65 | 65/100 | 0.40 | 40% | **39.0** | 39/100 | 🟥 Low |
| **Sparks** | 72 | 72/100 | 0.50 | 50% | **36.0** | 36/100 | 🟥 Low |

### Unified workflow and prioritization

```text
PROJECT CORE
     |
     +--> NODES
     |     I_n=90  R_t=0.20  S_m=72.0
     |     HIGH PRIORITY
     |
     +--> QUANTUM ACTIVITY
     |     I_n=85  R_t=0.30  S_m=59.5
     |     MEDIUM PRIORITY
     |
     +--> XLSL SHEETS
     |     I_n=70  R_t=0.35  S_m=45.5
     |     MEDIUM PRIORITY
     |
     +--> DIMENSIONS
     |     I_n=65  R_t=0.40  S_m=39.0
     |     LOW PRIORITY
     |
     +--> SPARKS
           I_n=72  R_t=0.50  S_m=36.0
           LOW PRIORITY

PRIORITIZED EXECUTION
1. Nodes          72.0
2. Quantum Activity 59.5
3. XLSL Sheets    45.5
4. Dimensions     39.0
5. Sparks         36.0
```

## Recommended execution order

1. **Advance Nodes** first because it has the strongest influence and lowest risk among the modules.
2. **Continue Quantum Activity** after Nodes; it retains a strong impact with moderate risk.
3. **Use XLSL Sheets** as an integration or delivery step at medium priority.
4. **Monitor Dimensions** and reduce its bottlenecks before raising priority.
5. **Address Sparks** last until teleportation risk is reduced or influence increases.

## Updating the dashboard

1. Replace the module values in the table.
2. Recalculate `S_m = I_n x (1 - R_t)`.
3. Recalculate `R_t` as a percentage for display.
4. Sort modules by descending `S_m`.
5. Update the workflow, status labels, and execution order consistently.

## Interpretation

- A high `I_n` improves priority.
- A high `R_t` reduces priority because dependencies or bottlenecks can block execution.
- `S_m` provides a single score for balancing impact against risk.

Completed and merged directly on `main`.

Commit: [`b9a3c12f479788365d15fe18d2bc3cd425a89451`](https://github.com/auraecosystem/Aura.Xlsl/commit/b9a3c12f479788365d15fe18d2bc3cd425a89451)  
Dashboard: [`@Khml^application.properties/README.md`](https://github.com/auraecosystem/Aura.Xlsl/blob/main/%40Khml%5Eapplication.properties/README.md)