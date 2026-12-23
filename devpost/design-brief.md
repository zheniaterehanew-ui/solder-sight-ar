---
status: approved
---

# Design brief: SolderSight AR — Hands-Free PC & Motherboard Build Guide

## The one spatial moment
You are assembling or upgrading a desktop PC at your workbench with a screwdriver in one hand and a component in the other. Through SPECS, a real-scale virtual ATX motherboard anchor (`30.5 × 24.4 cm`) sits directly on the bench in front of you: only the single active connector for your current build step glows with a pulsing cyan/gold target beacon and a compact floating step card hovering 6 cm above that exact slot, while every other header recedes until needed.

## Why it belongs on glasses
- Uses: **draws in the world** (real-scale slot highlights directly on the motherboard layout) + **leaves your body free** (hands hold screws, CPU, RAM, and power cables while eyes stay on the board).
- Why it's better than the phone or laptop version: When seating an AM5 CPU, lining up an M.2 standoff, or wiring tiny 2-pin `F_PANEL` headers, picking up a phone or scrolling a motherboard manual PDF forces you to drop your tool, lose your visual spot on the PCB, and risk ESD or bent pins. Pinning one clear highlight directly over the active slot lets you work continuously hands-free.

## Product or overlay
- Type: **overlay** (designed to align over a real ATX motherboard on a desk) demonstrated via a real-scale virtual stand-in PCB in Lens Studio Interactive Preview.
- What the real version would sense: Motherboard model / board corner registration to lock the PCB coordinate frame onto a physical motherboard on the desk.
- Stand-in for the preview: A real-scale (`30.5 × 24.4 cm`) glowing virtual ATX motherboard placed on a virtual workbench (`85 cm` forward, `-16 cm` below eye level, tilted `48°` toward the viewer for clear ergonomic inspection) with a `"Confirm & Next Step"` stand-in button (plus direct pinch on the active zone) advancing through all 5 build steps and a final `POST OK` verification state.

## Where things live
- Where the user is looking during the main task: Slightly downward (`~15°` below eye level) at the workbench surface roughly `85 cm` in front of them, well inside SPECS's `37° × 32°` field of view and `0.6–1.6 m` focus plane.
- **Virtual ATX Motherboard Stand-In**: Centered at `(0, -16, -85) cm`, tilted `48°` toward the user, real ATX scale `30.5 × 24.4 cm`, containing labeled zones for `CPU AM5`, `DIMM A1/A2/B1/B2`, `M.2 NVMe 2280`, `24-Pin ATX`, `8-Pin EPS`, and `F_PANEL`.
- **Active Zone Target Beacon**: Anchored directly on the currently active PCB zone (`+0.8 cm` off the board surface), gently pulsing in bright cyan/amber so it never disappears on an additive display.
- **Floating Step Callout Card**: Anchored `14 cm` above the top edge of the board at `(0, 4, -84) cm` (`30 × 8.5 cm`), facing the user with bright high-contrast typography showing only the current step index, action, and safety check.
- **On-Demand Pinout / Specs Drawer**: Hidden by default; appears at `(22, -4, -82) cm` (`16 × 13 cm`) only when the user pinches `Pinout Specs`, then hides again to keep the workspace clutter-free.
- **Workbench Control Bar**: Anchored at the near bottom edge of the bench at `(0, -29, -74) cm` (arms low, comfortable reach), featuring a `28 cm` `ProgressBar` and 3 big forgiving `UIKit` pinch buttons: `Prev` (`8.5 × 3.8 cm`), `Confirm & Next` (`14.5 × 4.0 cm`), and `Pinout Specs` (`10.5 × 3.8 cm`).

## Hands and input
- **Advance step**: Pinch `Confirm & Next` button (or pinch directly on the active highlighted PCB zone).
- **Review previous step**: Pinch `Prev` button.
- **Inspect technical specs / pinout**: Pinch `Pinout Specs` toggle button to show/hide torque, voltage, and pin numbers.
- **Restart build walkthrough**: After Step 5 (`POST OK — SYSTEM READY`), pinching `Confirm & Next` (relabeled `Restart Build`) resets cleanly to Step 1.
- Targets are big (`>= 8.5 × 3.8 cm`) and highlight clearly on hover/pinch using Spectacles Interaction Kit (SIK) and UIKit.
- Voice (if any) and the button that does the same job: None required; all controls operate cleanly via SIK pinch / mouse click in Interactive Preview.

## When things show
- **Inactive motherboard zones**: Dimmed to subtle low-luminance outlines so only the active step demands visual attention; completed zones switch to calm emerald green check states.
- **Active zone beacon & pointer**: Pulses smoothly only over the current step's connector(s) (e.g., strictly `A2` + `B2` during Step 2 Dual-Channel RAM, and both `24-Pin ATX` + `8-Pin EPS` during Step 4 Power).
- **Pinout / Specs panel**: Hidden by default; shows only when explicitly toggled by pinching `Pinout Specs`, and hides cleanly when toggled off.
- **Completion banner**: Replaces the step card with a bright emerald `POST OK — ALL 5 ZONES VERIFIED` state once all 5 steps are confirmed.
- If something needs attention out of view: All 5 board zones fit inside the compact `30.5 × 24.4 cm` bench area directly in front of the user.

## Done criteria
Each one can be checked in Lens Studio's Interactive Preview (using WASD + mouse pinch):
1. On launch, the real-scale virtual ATX motherboard (`30.5 × 24.4 cm`), Step `1/5` (`ESD Ground & CPU AM5 Socket`) callout card, and 3 big UIKit buttons appear comfortably in front of the user (`~85 cm` away, slightly below eye level) with bright additive-readable text and a pulsing highlight strictly on the `CPU AM5` socket + Pin-1 gold corner marker.
2. Pinching `Confirm & Next` advances to Step `2/5` (`Dual-Channel DDR5 RAM`), turning `CPU AM5` emerald green (completed), updating the `ProgressBar` to `40%`, and pulsing ONLY slots `A2` and `B2` (while leaving `A1` and `B1` dimmed).
3. Pinching `Pinout Specs` reveals the contextual technical card beside the board with exact specs for the active step (e.g., `Slots A2 + B2 · 1.1V DDR5 · Align notch`), and pinching `Pinout Specs` again hides it cleanly.
4. Advancing through Steps `3/5` (`M.2 NVMe 2280 Standoff`), `4/5` (`24-Pin ATX + 8-Pin EPS Power`), and `5/5` (`F_PANEL Pins 6 & 8`) highlights each exact PCB header in sequence, and confirming Step `5/5` transitions all zones to emerald green (`100%` progress, `POST OK — READY TO BOOT`).
5. Pinching `Prev` steps backward cleanly at any step, and pinching `Restart Build` from the completed state resets all 5 zones and progress back to Step `1/5`.

## Out of scope
- Live computer-vision detection of physical motherboard brands/models from camera frames (uses virtual ATX stand-in per preview limits).
- Persistent multi-session progress saving or multi-user shared lenses.
- Recording, identifying, or tracking other people.

## Risks and open questions
- **Feel unproven (requires real SPECS hardware):** Long-session visual comfort when looking down at a real workbench for 30+ minutes, physical alignment accuracy against glossy PCB reflections, and hand-tracking stability while holding metallic tools.
- **Logic proven (verified in Lens Studio Interactive Preview):** Spatial placement in real cm scale, additive-friendly contrast, progressive disclosure of only the active zone, SIK/UIKit pinch interactions, and full 5-step + pinout + reset state machine.

## Build notes for CLAD
- Build for SPECS so it runs and can be demonstrated in Lens Studio's preview. No SPECS device is available.
- Use Spectacles Interaction Kit (SIK) and UI Kit for all interactions, so they work with the mouse in Interactive Preview and with LEAF.
- Build any stand-in exactly as described above, and keep it obvious in the scene.
- Use real-world scale in centimeters. Keep content inside the user's view during the main task.
- The display is additive: black renders as transparent. Don't rely on black or very dark content to be seen; keep text light and readable from where the user stands.
- Get the basic flow working first, then add detail.
- Write LEAF scenarios for each done criterion, run them in preview, and report which pass. Say which criteria have no test.
- Don't record, identify, or follow people.

## After the build: judge it
1. **Does it work?** Verify all 5 done criteria in Lens Studio Interactive Preview (`WASD` walk-around + mouse pinch on `Confirm & Next`, `Prev`, `Pinout Specs`, and `Restart Build`).
2. **Walk around it.** Confirm the `30.5 × 24.4 cm` ATX board sits comfortably at `~85 cm` slightly below eye level and remains readable from left/right bench angles.
3. **Ask the three questions.** Draws in the world over the exact PCB slots? Yes. Leaves hands free for screwdriver/components? Yes. Better than scrolling a PDF on a phone? Yes.
4. **Check comfort.** No dark UI disappearing on additive display; pinout drawer stays hidden until requested; buttons sit low along the bench edge.
5. **Label what you know.** Logic proven in Interactive Preview; real-hardware optical alignment & tool-in-hand tracking feel unproven.
6. **Submit.** Record a `< 2 min` public YouTube video of Interactive Preview and publish the public GitHub repo with the Lens Studio project and `devpost/design-brief.md`.
