# Requirements: Decision Maker for Overthinkers

## Intent Analysis
- **Request Type**: New Project (Greenfield)
- **Scope**: Single-file static web app
- **Complexity**: Simple
- **Deployment**: Static hosting (GitHub Pages, Netlify, Vercel, or local file)

## Functional Requirements

### Inputs
- FR-01: Text input field for "Option A"
- FR-02: Text input field for "Option B"
- FR-03: Dropdown to select decision mode: Logical (🧠), Emotional (❤️), Savage (😈)
- FR-04: "Decide for me" button to trigger analysis

### Processing
- FR-05: On button click, call OpenAI Chat Completions API with both options and selected mode
- FR-06: API prompt instructs the model to return exactly 3 pros and 3 cons for each option
- FR-07: API prompt instructs the model to return a final decision with short explanation
- FR-08: Mode behavior:
  - Logical 🧠: rational, practical, objective tone
  - Emotional ❤️: feelings-based, happiness-focused tone
  - Savage 😈: brutally honest, slightly harsh but not offensive tone

### Output
- FR-09: Display results in card layout:
  - Option A card: 3 pros, 3 cons
  - Option B card: 3 pros, 3 cons
  - Final Decision card: winner + short explanation
- FR-10: User must provide their own OpenAI API key (entered in the UI, stored in memory only)

## Non-Functional Requirements
- NFR-01: Single HTML file — no build step, no backend, deployable anywhere static
- NFR-02: Dark theme UI
- NFR-03: Clean, modern card-based layout
- NFR-04: API key never persisted to localStorage or any storage (session memory only)
- NFR-05: Loading state shown while API call is in progress
- NFR-06: Error handling for missing inputs, missing API key, and API failures

## Extension Configuration
| Extension | Enabled | Decided At |
|---|---|---|
| Security Baseline | No | Requirements Analysis |
| Property-Based Testing | No | Requirements Analysis |
