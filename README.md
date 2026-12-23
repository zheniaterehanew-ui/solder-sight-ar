# SolderSight AR — Hands-Free PC & Motherboard Build Guide for SPECS

> **Learn AR with SPECS (Devpost Learn Hackathon)**  
> A real-scale (`30.5 × 24.4 cm`) hands-free spatial PC assembly assistant built for **Snap SPECS** using **Lens Studio v5.26**, **Spectacles Interaction Kit (SIK)**, and **UIKit**.

## Live Lens Studio Interactive Preview

| Step 1/5 — CPU Socket AM5 (Pin-1 Alignment) | Step 2/5 — Dual-Channel DDR5 (`A2` & `B2`) |
| :---: | :---: |
| ![Step 1 CPU AM5](docs/step1-cpu.jpg) | ![Step 2 DDR5](docs/step2-ddr5.jpg) |

| Progressive Disclosure — `DDR5 DIMM Specs` Drawer | `POST OK` — All 5/5 Zones Verified Green |
| :---: | :---: |
| ![DDR5 Pinout Drawer](docs/step2-pinout-drawer.jpg) | ![POST OK](docs/step6-post-ok.jpg) |

---

## The Spatial Problem

When assembling a desktop PC or troubleshooting hardware headers, both hands are occupied holding a screwdriver, CPU, RAM stick, or PSU cable. Constantly setting tools down to zoom into a motherboard manual PDF on a phone or laptop breaks focus, slows down the build, and increases ESD and bent-pin risk.

**SolderSight AR** puts step-by-step spatial guidance directly onto the motherboard itself:
- **1. CPU Socket AM5 (LGA1718):** Highlights the socket and golden Pin-1 alignment corner marker + ESD check.
- **2. Dual-Channel DDR5 RAM:** Highlights **strictly slots `A2` & `B2`** while keeping `A1` and `B1` dimmed so builders never mis-slot dual-channel kits.
- **3. M.2 NVMe PCIe 5.0 (`2280`):** Highlights the primary M.2 slot, 30° insert cue, and thermal pad reminder.
- **4. 24-Pin ATX + 8-Pin EPS Power:** Highlights both power headers simultaneously with modular cable safety check.
- **5. `F_PANEL` Front-Panel Header & `POST OK`:** Highlights pins 6 & 8 (`PWR_SW`) and finishes with an all-green `5/5 POST OK` readiness state.

---

## AR Design Principles Applied (`devpost/design-brief.md`)

- **Real-World Scale & Ergonomics:** Anchored at `85 cm` forward and slightly below eye level (`48°` workbench tilt), fitting comfortably inside SPECS's `37° × 32°` FOV and `0.6–1.6 m` focus plane.
- **Progressive Disclosure:** Only the active step's PCB zone pulses; completed zones shift to calm emerald green; the `Pinout Specs` technical drawer stays hidden until pinched.
- **Additive Display Contrast:** Bright glowing cyan, gold, emerald, and crisp white visuals — zero dark-on-black disappearing UI.
- **Big Forgiving SIK Pinch Targets:** Large `UIKit` buttons (`Prev`, `Confirm & Next`, `Pinout Specs`, `Restart Build`) plus an animated `ProgressBar` placed low along the bench edge.

---

## Project Layout

- [`devpost/design-brief.md`](devpost/design-brief.md): Approved Learn AR with SPECS design brief & verification checklist.
- [`Assets/Scripts/SolderSightAR.ts`](Assets/Scripts/SolderSightAR.ts): Self-contained TypeScript component using `UIKit.lspkg` (`Button`, `ProgressBar`, `RoundedRectangle`) and `InteractionKit.lspkg`.
- `specs-ar-lens.esproj`: Lens Studio v5.26 SPECS project manifest.

---

## Running in Lens Studio Interactive Preview

1. Open `specs-ar-lens.esproj` in **Lens Studio 5.25+**.
2. Ensure a SceneObject (`SolderSightAR_Root`) in `Scene Hierarchy` has the `SolderSightAR` script component attached.
3. Click inside **Preview 1** (Interactive Preview): use **WASD / Q / E** + right-drag to walk around the motherboard and **left-click (pinch)** on `Confirm & Next`, `Pinout Specs`, `Prev`, and `Restart Build`.

## License

MIT
