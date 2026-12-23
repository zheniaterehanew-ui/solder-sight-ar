import {Button} from "UIKit.lspkg/Scripts/Components/Button/Button"
import {ProgressBar} from "UIKit.lspkg/Scripts/Components/ProgressBar/ProgressBar"
import {RoundedRectangle} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangle"

type ZoneId = "cpu" | "ramA2" | "ramB2" | "m2" | "atx24" | "eps8" | "fpanel"

interface BuildStep {
  index: number
  shortTag: string
  title: string
  instruction: string
  safetyNote: string
  pinoutTitle: string
  pinoutDetails: string
  activeZones: ZoneId[]
  beaconPos: vec3
}

interface ZoneVisual {
  id: ZoneId
  label: string
  rect: RoundedRectangle
  labelText: Text
  basePos: vec3
  size: vec2
}

const STEPS: BuildStep[] = [
  {
    index: 0,
    shortTag: "STEP 1 / 5  ·  CPU SOCKET AM5",
    title: "Align Gold Triangle & Seat CPU",
    instruction: "Touch grounded chassis first. Match golden Pin-1 corner, drop CPU straight down with zero force, then close retention latch.",
    safetyNote: "ESD CHECK: Hold CPU strictly by PCB edges — never touch bottom pads.",
    pinoutTitle: "AM5 LGA1718 SPECS",
    pinoutDetails: "Socket: LGA 1718 (AM5)\nPin-1: Bottom-Left Gold Marker\nLatch Force: Firm ~3.5 kgf\nCooler Torque: Cross-pattern 0.6 N·m",
    activeZones: ["cpu"],
    beaconPos: new vec3(-3.5, 4.2, 1.2)
  },
  {
    index: 1,
    shortTag: "STEP 2 / 5  ·  DUAL-CHANNEL DDR5",
    title: "Populate Slots A2 & B2 Only",
    instruction: "Open top/bottom latches on highlighted slots A2 and B2. Align key notch and press evenly until both clips click locked.",
    safetyNote: "TOPOLOGY: Leave A1 and B1 empty for optimal dual-channel signal integrity.",
    pinoutTitle: "DDR5 DIMM SPECS",
    pinoutDetails: "Primary Pair: Slots A2 & B2\nKey Notch: Offset 1.8 mm (288-pin)\nVoltage: 1.1V JEDEC / 1.35V EXPO\nCheck: Both retention clips flush",
    activeZones: ["ramA2", "ramB2"],
    beaconPos: new vec3(7.4, 4.0, 1.2)
  },
  {
    index: 2,
    shortTag: "STEP 3 / 5  ·  M.2 NVME PCIe 5.0",
    title: "Insert M.2 2280 at 30° & Latch",
    instruction: "Slide NVMe drive into M.2_1 slot at a 30° angle until gold fingers seat, press flat onto 2280 standoff, and twist Q-Latch.",
    safetyNote: "THERMAL: Peel blue protective film off heatsink pad before tightening.",
    pinoutTitle: "M.2_1 SLOT SPECS",
    pinoutDetails: "Form Factor: 2280 (80 mm)\nBus: PCIe 5.0 x4 Direct to CPU\nKey: M-Key (3.3V Rail)\nStandoff: Tool-less Q-Latch Lock",
    activeZones: ["m2"],
    beaconPos: new vec3(-3.2, -3.5, 1.2)
  },
  {
    index: 3,
    shortTag: "STEP 4 / 5  ·  ATX & EPS POWER",
    title: "Seat 24-Pin ATX + 8-Pin CPU Power",
    instruction: "Plug 24-pin main power on right edge and 8-pin EPS top-left. Verify retention hooks sit flush with zero visible gap.",
    safetyNote: "WARNING: Never mix modular PSU cables between different power supplies.",
    pinoutTitle: "POWER RAILS SPECS",
    pinoutDetails: "ATX_24P: +12V / +5V / +3.3V / PS_ON#\nEPS_8P: 4x +12V (Top) / 4x GND\nMax Draw: 300W+ Continuous\nCheck: Audible latch click on both",
    activeZones: ["atx24", "eps8"],
    beaconPos: new vec3(12.2, 0.2, 1.2)
  },
  {
    index: 4,
    shortTag: "STEP 5 / 5  ·  FRONT PANEL & POST",
    title: "Wire F_PANEL PWR_SW (Pins 6 & 8)",
    instruction: "Connect PWR_SW across top-right pins 6 & 8 of the F_PANEL header (polarity independent), then flip PSU switch to ON.",
    safetyNote: "POST CHECK: Confirm CPU -> DRAM -> VGA -> BOOT LEDs clear to green.",
    pinoutTitle: "F_PANEL 9-PIN HEADER",
    pinoutDetails: "Pins 2+4: Power LED (+ / -)\nPins 6+8: Power Switch (PWR_SW)\nPins 1+3: HDD Activity LED\nPins 5+7: Reset Switch (RST_SW)",
    activeZones: ["fpanel"],
    beaconPos: new vec3(9.5, -9.2, 1.2)
  }
]

// Additive-friendly high-contrast color palette (avoid dark/black which disappears on optical waveguides)
const COL_PCB_BG = new vec4(0.08, 0.24, 0.22, 0.88)
const COL_PCB_BORDER = new vec4(0.18, 0.85, 0.78, 1.0)
const COL_ZONE_IDLE_BG = new vec4(0.14, 0.22, 0.28, 0.72)
const COL_ZONE_IDLE_BORDER = new vec4(0.45, 0.65, 0.75, 0.85)
const COL_ZONE_ACTIVE_BG = new vec4(0.08, 0.62, 0.72, 0.92)
const COL_ZONE_ACTIVE_BORDER = new vec4(0.35, 0.98, 1.0, 1.0)
const COL_ZONE_DONE_BG = new vec4(0.10, 0.48, 0.30, 0.86)
const COL_ZONE_DONE_BORDER = new vec4(0.35, 0.98, 0.65, 1.0)
const COL_GOLD = new vec4(1.0, 0.82, 0.22, 1.0)
const COL_CARD_BG = new vec4(0.09, 0.16, 0.26, 0.92)
const COL_PINOUT_BG = new vec4(0.14, 0.14, 0.28, 0.94)
const COL_TEXT_WHITE = new vec4(0.96, 0.99, 1.0, 1.0)
const COL_TEXT_CYAN = new vec4(0.42, 0.96, 1.0, 1.0)
const COL_TEXT_GOLD = new vec4(1.0, 0.86, 0.35, 1.0)
const COL_TEXT_GREEN = new vec4(0.42, 1.0, 0.68, 1.0)

/**
 * SolderSight AR — Hands-Free PC & Motherboard Build Guide for SPECS.
 * Procedurally builds a real-scale ATX motherboard stand-in (30.5 x 24.4 cm),
 * pulsing active-step AR beacon, contextual pinout drawer, and SIK/UIKit controls.
 */
@component
export class SolderSightAR extends BaseScriptComponent {
  private rootObj: SceneObject | null = null
  private boardObj: SceneObject | null = null
  private beaconObj: SceneObject | null = null
  private beaconRing: RoundedRectangle | null = null
  private pinoutPanelObj: SceneObject | null = null

  private stepTagText: Text | null = null
  private stepTitleText: Text | null = null
  private stepBodyText: Text | null = null
  private safetyText: Text | null = null
  private pinoutTitleText: Text | null = null
  private pinoutBodyText: Text | null = null
  private nextBtnLabel: Text | null = null
  private pinoutBtnLabel: Text | null = null
  private progressBar: ProgressBar | null = null

  private zones: Map<ZoneId, ZoneVisual> = new Map()
  private currentStep: number = 0
  private completedAll: boolean = false
  private pinoutVisible: boolean = false
  private elapsed: number = 0

  onAwake(): void {
    this.createEvent("OnStartEvent").bind(() => {
      this.buildScene()
      this.renderState()
    })

    this.createEvent("UpdateEvent").bind((ev: UpdateEvent) => {
      this.animateBeacon(ev.getDeltaTime())
    })
  }

  private buildScene(): void {
    // Anchor entire workbench comfortably at 85 cm in front, slightly below eye level
    const root = global.scene.createSceneObject("SolderSight_Workbench")
    root.setParent(this.sceneObject)
    root.getTransform().setLocalPosition(new vec3(0, -14, -85))
    this.rootObj = root

    // 1. Virtual ATX Motherboard Stand-In (real-world ATX scale: 30.5 cm x 24.4 cm)
    const board = global.scene.createSceneObject("ATX_Motherboard_StandIn")
    board.setParent(root)
    board.getTransform().setLocalPosition(new vec3(0, -2, 0))
    // Tilt 48 deg backwards so user looks comfortably down at the bench
    board.getTransform().setLocalRotation(quat.fromEulerAngles(-0.84, 0, 0))
    this.boardObj = board

    this.createRoundedPanel(board, "PCB_Substrate", new vec2(30.5, 24.4), new vec3(0, 0, 0), COL_PCB_BG, COL_PCB_BORDER, 0.35, 1.0)
    this.createWorldText(
      board,
      "PCB_Silkscreen",
      "SOLDERSIGHT AR  ·  ATX B650 VIRTUAL STAND-IN (30.5 x 24.4 cm)",
      new vec3(0, 10.9, 0.25),
      18,
      COL_TEXT_CYAN,
      28
    )

    // Decorative dim VRM heatsink & PCIe x16 graphics slot for unmistakable motherboard silhouette
    this.createRoundedPanel(board, "VRM_Heatsink_Left", new vec2(3.6, 10.5), new vec3(-11.5, 4.2, 0.15), new vec4(0.16, 0.22, 0.26, 0.78), new vec4(0.35, 0.50, 0.58, 0.75), 0.15, 0.4)
    this.createRoundedPanel(board, "PCIe_x16_Slot", new vec2(15.0, 1.5), new vec3(-2.5, -7.2, 0.15), new vec4(0.18, 0.24, 0.30, 0.80), new vec4(0.45, 0.60, 0.70, 0.80), 0.12, 0.25)
    this.createWorldText(board, "PCIe_Label", "PCIe 5.0 x16", new vec3(-2.5, -7.2, 0.35), 14, new vec4(0.7, 0.85, 0.92, 0.85), 14)

    // Dim unused RAM slots A1 and B1 (never highlighted during dual-channel Step 2)
    this.createRoundedPanel(board, "DIMM_A1_Dim", new vec2(1.2, 11.2), new vec3(3.6, 4.0, 0.18), new vec4(0.11, 0.16, 0.20, 0.55), new vec4(0.30, 0.40, 0.48, 0.55), 0.08, 0.2)
    this.createRoundedPanel(board, "DIMM_B1_Dim", new vec2(1.2, 11.2), new vec3(7.4, 4.0, 0.18), new vec4(0.11, 0.16, 0.20, 0.55), new vec4(0.30, 0.40, 0.48, 0.55), 0.08, 0.2)

    // Interactive Highlightable Hardware Zones directly on the PCB
    this.registerZone(board, "cpu", "CPU AM5\nLGA1718", new vec3(-3.5, 4.2, 0.22), new vec2(6.4, 6.4))
    // Golden Pin-1 corner indicator inside CPU socket
    this.createRoundedPanel(board, "CPU_Pin1_Triangle", new vec2(1.1, 1.1), new vec3(-6.0, 1.7, 0.35), COL_GOLD, COL_GOLD, 0.05, 0.2)

    this.registerZone(board, "ramA2", "A2", new vec3(5.5, 4.0, 0.24), new vec2(1.35, 11.2))
    this.registerZone(board, "ramB2", "B2", new vec3(9.3, 4.0, 0.24), new vec2(1.35, 11.2))
    this.registerZone(board, "m2", "M.2_1 NVMe 2280", new vec3(-3.2, -3.5, 0.22), new vec2(10.8, 2.5))
    this.registerZone(board, "atx24", "24P\nATX", new vec3(13.2, 1.4, 0.22), new vec2(2.1, 7.6))
    this.registerZone(board, "eps8", "8P EPS", new vec3(-9.2, 10.0, 0.22), new vec2(3.6, 1.9))
    this.registerZone(board, "fpanel", "F_PANEL\nPINS 6&8", new vec3(9.5, -9.2, 0.22), new vec2(5.8, 2.6))

    // Pulsing 3D AR Target Beacon floating cleanly just above the active PCB zone
    const beacon = global.scene.createSceneObject("Active_Step_Beacon")
    beacon.setParent(board)
    beacon.getTransform().setLocalPosition(STEPS[0].beaconPos)
    this.beaconRing = this.createRoundedPanel(
      beacon,
      "Beacon_Halo",
      new vec2(3.6, 3.6),
      new vec3(0, 0, 0),
      new vec4(0.10, 0.85, 0.95, 0.25),
      COL_GOLD,
      0.34,
      1.8
    )
    this.createWorldText(beacon, "Beacon_Arrow", "▼", new vec3(0, 0.1, 0.25), 42, COL_TEXT_GOLD, 4)
    this.beaconObj = beacon

    // 2. Floating Step Callout Card directly above the motherboard (facing user cleanly)
    const card = global.scene.createSceneObject("Step_Callout_Card")
    card.setParent(root)
    card.getTransform().setLocalPosition(new vec3(0, 17.5, -2))
    this.createRoundedPanel(card, "Card_Bg", new vec2(33.0, 12.6), new vec3(0, 0, 0), new vec4(0.06, 0.13, 0.22, 0.96), COL_ZONE_ACTIVE_BORDER, 0.30, 1.2)

    this.stepTagText = this.createWorldText(card, "Step_Tag", "", new vec3(0, 4.4, 0.3), 30, COL_TEXT_CYAN, 30)
    this.stepTitleText = this.createWorldText(card, "Step_Title", "", new vec3(0, 2.0, 0.3), 42, COL_TEXT_WHITE, 30)
    this.stepBodyText = this.createWorldText(card, "Step_Body", "", new vec3(0, -1.2, 0.3), 24, new vec4(0.90, 0.96, 1.0, 1.0), 30)
    this.safetyText = this.createWorldText(card, "Safety_Line", "", new vec3(0, -4.6, 0.3), 21, COL_TEXT_GOLD, 30)

    // 3. On-Demand Contextual Pinout / Specs Drawer (hidden by default, centered cleanly inside FOV!)
    const pinout = global.scene.createSceneObject("Pinout_Specs_Drawer")
    pinout.setParent(root)
    pinout.getTransform().setLocalPosition(new vec3(0, 3.5, 11))
    this.createRoundedPanel(pinout, "Pinout_Bg", new vec2(26.0, 12.0), new vec3(0, 0, 0), new vec4(0.09, 0.11, 0.22, 0.97), COL_GOLD, 0.32, 1.1)
    this.pinoutTitleText = this.createWorldText(pinout, "Pinout_Title", "", new vec3(0, 4.0, 0.3), 30, COL_TEXT_GOLD, 24)
    this.pinoutBodyText = this.createWorldText(pinout, "Pinout_Body", "", new vec3(0, -0.9, 0.3), 23, COL_TEXT_WHITE, 24)
    pinout.enabled = false
    this.pinoutPanelObj = pinout

    // 4. Low Workbench Control Bar (ProgressBar + 3 Big SIK Pinch Buttons)
    const controls = global.scene.createSceneObject("Workbench_Controls")
    controls.setParent(root)
    controls.getTransform().setLocalPosition(new vec3(0, -13.5, 12))
    controls.getTransform().setLocalRotation(quat.fromEulerAngles(-0.35, 0, 0))

    // Animated UIKit ProgressBar
    const pbObj = global.scene.createSceneObject("Build_ProgressBar")
    pbObj.setParent(controls)
    pbObj.getTransform().setLocalPosition(new vec3(0, 3.2, 0))
    const pb = pbObj.createComponent(ProgressBar.getTypeName()) as ProgressBar
    pb.size = new vec3(28, 1.1, 1)
    pb.currentValue = 0.2
    this.progressBar = pb

    // Button 1: Prev
    this.createUIButton(controls, "Btn_Prev", "◀ Prev", new vec3(-12.2, -0.8, 0), new vec3(8.5, 3.8, 1), () => {
      this.handlePrev()
    })

    // Button 2: Confirm & Next Step (Primary big target)
    this.nextBtnLabel = this.createUIButton(
      controls,
      "Btn_Next",
      "Confirm & Next ▶",
      new vec3(0, -0.8, 0),
      new vec3(14.0, 4.1, 1),
      () => {
        this.handleNextOrRestart()
      }
    )

    // Button 3: Toggle Pinout / Specs
    this.pinoutBtnLabel = this.createUIButton(
      controls,
      "Btn_Pinout",
      "Pinout Specs",
      new vec3(12.6, -0.8, 0),
      new vec3(9.8, 3.8, 1),
      () => {
        this.pinoutVisible = !this.pinoutVisible
        this.renderState()
      }
    )
  }

  private registerZone(parent: SceneObject, id: ZoneId, label: string, pos: vec3, size: vec2): void {
    const obj = global.scene.createSceneObject(`Zone_${id}`)
    obj.setParent(parent)
    obj.getTransform().setLocalPosition(pos)

    const rect = obj.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    rect.size = size
    rect.cornerRadius = 0.35
    rect.backgroundColor = COL_ZONE_IDLE_BG
    rect.border = true
    rect.borderSize = 0.22
    rect.borderColor = COL_ZONE_IDLE_BORDER
    rect.initialize()

    const lbl = this.createWorldText(obj, `Label_${id}`, label, new vec3(0, 0, 0.18), 22, COL_TEXT_WHITE, size.x + 3.0)
    this.zones.set(id, {id, label, rect, labelText: lbl, basePos: pos, size})
  }

  private createRoundedPanel(
    parent: SceneObject,
    name: string,
    size: vec2,
    pos: vec3,
    bgColor: vec4,
    borderColor: vec4,
    borderSize: number,
    cornerRadius: number
  ): RoundedRectangle {
    const obj = global.scene.createSceneObject(name)
    obj.setParent(parent)
    obj.getTransform().setLocalPosition(pos)
    const rect = obj.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
    rect.size = size
    rect.cornerRadius = cornerRadius
    rect.backgroundColor = bgColor
    rect.border = true
    rect.borderSize = borderSize
    rect.borderColor = borderColor
    rect.initialize()
    return rect
  }

  private createWorldText(
    parent: SceneObject,
    name: string,
    content: string,
    pos: vec3,
    fontSize: number,
    color: vec4,
    wrapWidthCm: number
  ): Text {
    const obj = global.scene.createSceneObject(name)
    obj.setParent(parent)
    obj.getTransform().setLocalPosition(pos)
    const text = obj.createComponent("Component.Text") as Text
    text.text = content
    text.size = fontSize
    text.textFill.color = color
    text.horizontalAlignment = HorizontalAlignment.Center
    text.verticalAlignment = VerticalAlignment.Center
    text.horizontalOverflow = HorizontalOverflow.Wrap
    text.depthTest = true
    text.layoutRect = Rect.create(-wrapWidthCm * 0.5, wrapWidthCm * 0.5, -4, 4)
    return text
  }

  private createUIButton(
    parent: SceneObject,
    name: string,
    label: string,
    pos: vec3,
    size: vec3,
    onPress: () => void
  ): Text {
    const obj = global.scene.createSceneObject(name)
    obj.setParent(parent)
    obj.getTransform().setLocalPosition(pos)

    const btn = obj.createComponent(Button.getTypeName()) as Button
    btn.size = size
    btn.initialize()
    btn.onTriggerUp.add(() => {
      onPress()
    })

    return this.createWorldText(obj, `${name}_Label`, label, new vec3(0, 0, 0.6), 32, COL_TEXT_WHITE, size.x)
  }

  private handlePrev(): void {
    if (this.completedAll) {
      this.completedAll = false
      this.currentStep = STEPS.length - 1
    } else if (this.currentStep > 0) {
      this.currentStep -= 1
    }
    this.renderState()
  }

  private handleNextOrRestart(): void {
    if (this.completedAll) {
      this.completedAll = false
      this.currentStep = 0
      this.pinoutVisible = false
      this.renderState()
      return
    }
    if (this.currentStep < STEPS.length - 1) {
      this.currentStep += 1
    } else {
      this.completedAll = true
    }
    this.renderState()
  }

  private isZoneCompleted(zoneId: ZoneId): boolean {
    if (this.completedAll) return true
    for (let i = 0; i < this.currentStep; i++) {
      if (STEPS[i].activeZones.includes(zoneId)) return true
    }
    return false
  }

  private renderState(): void {
    const step = STEPS[this.currentStep]

    // Update all PCB hardware zone highlights
    this.zones.forEach((zone) => {
      const isDone = this.isZoneCompleted(zone.id)
      const isActive = !this.completedAll && step.activeZones.includes(zone.id)

      if (isActive) {
        zone.rect.backgroundColor = COL_ZONE_ACTIVE_BG
        zone.rect.borderColor = COL_ZONE_ACTIVE_BORDER
        zone.rect.borderSize = 0.34
        zone.labelText.textFill.color = COL_TEXT_WHITE
      } else if (isDone) {
        zone.rect.backgroundColor = COL_ZONE_DONE_BG
        zone.rect.borderColor = COL_ZONE_DONE_BORDER
        zone.rect.borderSize = 0.24
        zone.labelText.textFill.color = COL_TEXT_GREEN
      } else {
        zone.rect.backgroundColor = COL_ZONE_IDLE_BG
        zone.rect.borderColor = COL_ZONE_IDLE_BORDER
        zone.rect.borderSize = 0.16
        zone.labelText.textFill.color = new vec4(0.68, 0.78, 0.86, 0.78)
      }
    })

    // Update floating step callout card & progress bar
    if (this.completedAll) {
      if (this.stepTagText) {
        this.stepTagText.text = "POST OK  ·  5 / 5 ZONES VERIFIED"
        this.stepTagText.textFill.color = COL_TEXT_GREEN
      }
      if (this.stepTitleText) this.stepTitleText.text = "Motherboard Ready for First Boot!"
      if (this.stepBodyText) {
        this.stepBodyText.text =
          "CPU AM5, Dual-Channel DDR5 (A2/B2), M.2 NVMe, 24-Pin + 8-Pin Power, and F_PANEL PWR_SW all confirmed."
      }
      if (this.safetyText) this.safetyText.text = "Pinch 'Restart Build' to run another hands-free walkthrough."
      if (this.nextBtnLabel) this.nextBtnLabel.text = "↺ Restart Build"
      if (this.progressBar) this.progressBar.currentValue = 1.0
      if (this.beaconObj) this.beaconObj.enabled = false
    } else {
      if (this.stepTagText) {
        this.stepTagText.text = step.shortTag
        this.stepTagText.textFill.color = COL_TEXT_CYAN
      }
      if (this.stepTitleText) this.stepTitleText.text = step.title
      if (this.stepBodyText) this.stepBodyText.text = step.instruction
      if (this.safetyText) this.safetyText.text = step.safetyNote
      if (this.nextBtnLabel) {
        this.nextBtnLabel.text = this.currentStep === STEPS.length - 1 ? "✓ Finish & POST" : "Confirm & Next ▶"
      }
      if (this.progressBar) this.progressBar.currentValue = (this.currentStep + 1) / STEPS.length
      if (this.beaconObj) {
        this.beaconObj.enabled = true
        this.beaconObj.getTransform().setLocalPosition(step.beaconPos)
      }
    }

    // Update contextual Pinout / Specs drawer
    if (this.pinoutPanelObj) this.pinoutPanelObj.enabled = this.pinoutVisible
    if (this.pinoutTitleText) this.pinoutTitleText.text = step.pinoutTitle
    if (this.pinoutBodyText) this.pinoutBodyText.text = step.pinoutDetails
    if (this.pinoutBtnLabel) this.pinoutBtnLabel.text = this.pinoutVisible ? "Hide Specs" : "Pinout Specs"
  }

  private animateBeacon(dt: number): void {
    this.elapsed += dt
    if (!this.beaconObj || !this.beaconObj.enabled || this.completedAll) return
    const base = STEPS[this.currentStep].beaconPos
    const bob = Math.sin(this.elapsed * 4.0) * 0.7
    this.beaconObj.getTransform().setLocalPosition(new vec3(base.x, base.y + 3.6, base.z + 1.8 + bob))

    if (this.beaconRing) {
      const pulse = 0.55 + 0.45 * Math.sin(this.elapsed * 5.0)
      this.beaconRing.borderColor = new vec4(1.0, 0.82, 0.22, pulse)
    }
  }
}
