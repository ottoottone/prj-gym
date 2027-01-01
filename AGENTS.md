# AGENTS.md — Project Gym (`prj-gym`)

Guidance for AI agents maintaining this workout-planning site and its private companion repository (`../prj-gym-private`).

## Repository layout & privacy

- **Public repo (`/home/opc/projects/prj-gym`)**: Jekyll site published to GitHub Pages (`https://ottoottone.github.io/prj-gym/`). Contains exercise plans (`_data/workouts.yml`), layout/styles/scripts, illustrations (`assets/images/exercises/`), and aggregate non-identifying monthly stats (`stats/index.md`).
  - **Strict privacy rule:** Never store the user's name, geolocation, gym brand/address, medical diagnoses, or personal health history in this public repository.
- **Private repo (`/home/opc/projects/prj-gym-private`)**: Stores personal calibration context (`notes/private-intake.md`), structured workout logs (`data/workout-log.csv`), and monthly review notes (`notes/reviews.md`).
  - Never invent missing sessions, loads, repetitions, heart-rate readings, or progress.

## Gym layout & equipment constraints

- **Separate zones (machines vs. free weights):** In the user's gym, free weights (dumbbells, barbells, adjustable benches) and pin-loaded machines are located in **two different areas**.
  - Group machine exercises consecutively and free-weight exercises consecutively within each session so the user does not have to switch back and forth frequently between areas.
  - Keep transitions minimal (at most one transition from machines to free weights per workout, or an all-machine strength block).
  - When writing "If busy" fallbacks, prefer an alternative in the **same zone** first whenever practical.
- **Scarcity of light free weights below 12 kg:** The gym has very few barbells / light free weights below 12 kg, which makes light free-weight progressions challenging (especially for upper-body or overhead movements).
  - Keep light-load movements machine-friendly (pin-loaded weight stacks that allow small, easy increments) or always pair free-weight exercises with an obvious machine-zone alternative when light weights are unavailable.
- **Limited floor / mat space:** The area available for floor exercises (such as Bird-dog or full-reach Dead bug) is tight.
  - Prefer compact movements (short-lever or single-limb floor variations) or standing/cable/machine core alternatives (e.g., cable Pallof press or seated ab machine) rather than sprawling floor exercises that need long arm-and-leg clearance.

## Coaching & programming rules

- **Schedule & time budget:** Two sessions per week (Tuesday / Saturday), strict **60-minute** budget:
  - 20 min starting cardio (serves as the full warm-up; elliptical first, ~110–125 bpm + talk test)
  - 30 min strength: 3 universal exercises × 3 full sets of 8–12 clean reps (~60s rest)
  - 10 min core & wrap-up: 1 mat core exercise × 3 sets + wrap-up
- **Safety first:** Put safety before progression and consistency before intensity. Avoid aggressive neck stretching or neck-loading movements. Leave starting loads `TBD` until calibrated in the gym.
- **Fewer exercises, full sets:** Prefer 3 simple exercises at 3 full sets each over more exercises at 2 sets.

## Mobile-first UX & movement illustration standards

- **Phone-first usability:** The site is primarily used on a phone on the gym floor between sets. Every layout, button, and Movement Guide modal must render cleanly at narrow phone widths (360–430 px), with zero horizontal overflow, legible contrast in all headers/modals, pinned modal headers with independent inner scrolling (`100dvh`), and compact top-of-page controls.
- **Multi-step movement explanations:** Every strength and core exercise must include a **3-step illustrated movement sequence** (animated GIF-like loop with Play/Pause + clickable step filmstrip) in its Movement Guide, paired with concise "Where you should feel it" and form-check cues so the user can immediately verify technique on the gym floor.
- **Illustration style:** Cohesive technical line-art on warm cream (`#fff7ed`), charcoal outlines (`#111827`), cobalt blue shirt (`#3524ff`), dark athletic shorts/tights, and coral-red motion arrows (`#ff604d`), 4:3 aspect ratio, no text baked into images.
