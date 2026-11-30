---
name: AeroOps Precision Command
colors:
  surface: '#0f131d'
  surface-dim: '#0f131d'
  surface-bright: '#353944'
  surface-container-lowest: '#0a0e18'
  surface-container-low: '#171b26'
  surface-container: '#1c1f2a'
  surface-container-high: '#262a35'
  surface-container-highest: '#313540'
  on-surface: '#dfe2f1'
  on-surface-variant: '#c1c6d7'
  inverse-surface: '#dfe2f1'
  inverse-on-surface: '#2c303b'
  outline: '#8b91a0'
  outline-variant: '#414754'
  surface-tint: '#abc7ff'
  primary: '#abc7ff'
  on-primary: '#002f65'
  primary-container: '#438fff'
  on-primary-container: '#002959'
  inverse-primary: '#005cbb'
  secondary: '#4cd7f6'
  on-secondary: '#003640'
  secondary-container: '#03b5d3'
  on-secondary-container: '#00424e'
  tertiary: '#4edea3'
  on-tertiary: '#003824'
  tertiary-container: '#00a572'
  on-tertiary-container: '#00311f'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d7e3ff'
  primary-fixed-dim: '#abc7ff'
  on-primary-fixed: '#001b3f'
  on-primary-fixed-variant: '#00458f'
  secondary-fixed: '#acedff'
  secondary-fixed-dim: '#4cd7f6'
  on-secondary-fixed: '#001f26'
  on-secondary-fixed-variant: '#004e5c'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#0f131d'
  on-background: '#dfe2f1'
  surface-variant: '#313540'
typography:
  display-lg:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0em
  title-md:
    fontFamily: Geist
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  body-md:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0em
  body-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
    letterSpacing: 0.01em
  data-mono-lg:
    fontFamily: JetBrains Mono
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: -0.02em
  data-mono-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: -0.01em
  data-mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0em
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 10px
    fontWeight: '600'
    lineHeight: 12px
    letterSpacing: 0.08em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 0.75rem
  gutter-desktop: 1rem
  margin: 1rem
  margin-desktop: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 0.75rem
  space-lg: 1rem
  space-xl: 1.5rem
---

## Brand & Style

The design system embodies an uncompromising aerospace and naval-grade mission control experience. Designed for high-stakes autonomous fleet operations, mission payload telemetry, and dynamic aerial dispatch, the visual language balances technical precision with high cognitive clarity.

The aesthetic fuses **Modern Tactical Glassmorphism** with **Industrial Instrument Minimal-Brutalism**:
- **Tactical HUD Clarity:** Surfaces prioritize geographic and 3D terrain focus, allowing map overlays, real-time video streams, and point clouds to dominate the viewport.
- **Instrument Precision:** Dense telemetry layouts utilize structural dividers, hairline borders, and strict spatial modularity.
- **Controlled Luminescence:** Information illumination replaces arbitrary decoration. Status beacons, telemetry vectors, and actionable waypoints emit subtle optical glows against dark carbon layers to ensure visibility in low-light command vehicles and brightly lit control rooms alike.

## Colors

The palette is engineered for prolonged operational focus, high data density, and immediate anomaly detection. Built upon an ultra-deep carbon base, high-saturation signal colors pierce through contextual layers without visual vibration.

### Core Canvas & Panels
- **Base Canvas (`#070A11` to `#0B0F19`):** Subdued oceanic carbon that provides infinite optical depth beneath geospatial viewports and HUD elements.
- **Surfaces & Overlays (`#0F172A` / `#1E293B`):** Dark cool-slate panels carrying variable opacity (`rgba(15, 23, 42, 0.82)`) to reveal background telemetry and satellite imagery contextually.
- **Precision Borders (`rgba(255, 255, 255, 0.08)` to `rgba(255, 255, 255, 0.14)`): Hairline structural demarcation.

### Interactive & Mission Chromas
- **Command Blue (`#0080FF`) & Tech Cyan (`#06B6D4`):** Primary interactive targets, selected assets, scheduled flight vectors, and automated geofence barriers.
- **Trajectory Teal (`#14B8A6`):** Historical path telemetry, executed lidar passes, and ground-station link lines.

### Critical Telemetry & Status Signals
- **Nominal / Operational (`#10B981` / `#34D399`):** Full telemetry lock, healthy battery, mission in progress.
- **Caution / Degraded (`#F59E0B` / `#FBBF24`):** RTK drift, low battery threshold, wind shear alert.
- **Critical / Emergency (`#EF4444` / `#F43F5E`):** Geofence breach, lost C2 link, motor stall, terrain collision warning.

## Typography

The typography architecture uses a three-tier system structured for rapid scanning and instantaneous alphanumeric discernment under mission stress:

1. **Space Grotesk (Structural Titles & Headers):** Clean geometric terminals lend an engineering authority to platform headers, zone tags, and dialog titles.
2. **Geist (Body & Navigation UI):** Ultra-neutral grotesque sans-serif chosen for dense situational metadata, breadcrumbs, menus, and system prompts without visual fatigue.
3. **JetBrains Mono (Data & Telemetry Engine):** Dedicated to all numerical feedback—coordinates (lat/long/alt), velocity vectors, battery percentages, millivolt diagnostics, and UTC mission timers. The monospaced cadence prevents layout jitter when values refresh at 30Hz–60Hz.

### Typography Rules
- Labels and telemetry descriptors must render in `label-caps` with uppercase transformations (`text-transform: uppercase`) and light slate tints (`#94A3B8`).
- Numerical coordinates, sensor reads, and operational status codes must always pair with `JetBrains Mono`.

## Layout & Spacing

The layout model is anchored by a **Full-Bleed Spatial Canvas** optimized for operational telemetry, video pipelines, and GIS cartography:

- **Desktop & Command Console (Default):** Fluid dock architecture. A primary 3D map/video canvas fills the screen, bordered by floating, collapsible docking rails (left: 320px–380px device fleet tree; right: 360px–420px payload controls & telemetry HUD).
- **Grid Layout:** 12-column variable grid with compact gutters (`0.75rem` to `1rem`) within floating overlay cards, enabling maximal screen real estate allocation for visual feeds.
- **Component Density:** Dense information architecture. Compact vertical paddings (`space-xs` to `space-sm`) allow multi-UAV status lists and payload matrices to remain visible above the fold.
- **Breakpoints:**
  - `Mobile / Tactical Handheld (< 768px)`: Collapses side docks into bottom sheets and top-anchored HUD pills.
  - `Tablet / Ground Station (768px - 1199px)`: Off-canvas drawer navigation; compact right telemetry dock.
  - `Command Wall / Dual Monitor (>= 1200px)`: Simultaneous multi-stream, floating docked panels, persistent telemetry strip.

## Elevation & Depth

Visual hierarchy does not use diffuse paper drop shadows. Instead, it relies on **Tonal Stratification, Backdrop Diffusion, and Hairline Illumination**:

### 1. The Surface Continuum
- **Level 0 (Operational Canvas):** Deepest stratum `#070A11`—pure map tiles, 3D terrain mesh, or raw low-latency RTSP camera feeds.
- **Level 1 (Docking HUD Rails):** `rgba(15, 23, 42, 0.75)` with `backdrop-filter: blur(16px)` and border `1px solid rgba(255, 255, 255, 0.08)`.
- **Level 2 (Interactive Modules & Float Cards):** `rgba(30, 41, 59, 0.85)` with `backdrop-filter: blur(20px)` and border `1px solid rgba(255, 255, 255, 0.12)`.
- **Level 3 (Modal Alerts & Flyout Menus):** `#1E293B` solid-fill or `rgba(15, 23, 42, 0.95)` with border `1px solid rgba(0, 128, 255, 0.4)`.

### 2. Micro-Illumination & Edge Lighting
- **Hairline Highlights:** Outer panel borders use inner-light techniques (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08)`).
- **Status Luminescence:** Critical states emit targeted micro-glows:
  - *Emergency/Disarm:* `box-shadow: 0 0 12px rgba(239, 68, 68, 0.35)`
  - *Link Active/Autonomous:* `box-shadow: 0 0 12px rgba(0, 128, 255, 0.35)`
  - *Live Waypoint Pin:* `filter: drop-shadow(0 0 6px rgba(6, 182, 212, 0.6))`

## Shapes

The geometric signature uses **Level 1 (Soft / Precision Cut)** contours to project industrial robustness, avoiding toy-like circularity:

- **Corner Radii:** Standard interactive elements (buttons, inputs, telemetry pills) feature a strict `0.25rem` (4px) radius. Floating panels, telemetry cards, and flyout overlays cap at `0.5rem` (8px).
- **Technical Chamfers & Hard Edges:** Auxiliary data tags and weapon/payload safety covers may adopt 45-degree corner notches (chamfers) for mechanical flavor.
- **Status Dots & Crosshairs:** Micro indicators (satellites, RTK lock, gimbal orientation) remain sharp circular dots (full radius) or hairline crosshair polygons.

## Components

### Buttons & Trigger Controls
- **Primary Mission Button:** Background `#0080FF`, hover `#0284C7`, text `#FFFFFF`, border `1px solid rgba(255, 255, 255, 0.2)`. Active state triggers internal micro-glow.
- **Secondary / Instrumental Button:** Background `rgba(30, 41, 59, 0.6)`, text `#E2E8F0`, border `1px solid rgba(255, 255, 255, 0.1)`. Hover shifts background to `rgba(51, 65, 85, 0.8)` with border color shifting to `#06B6D4`.
- **Emergency Action (Return-to-Home / Cutoff):** Deep crimson fill `rgba(239, 68, 68, 0.2)` with vibrant border `1px solid #EF4444`, text `#FCA5A5`. Active state engages warning strobe pulsation.

### Telemetry HUD Chips & Indicators
- Compact height (22px to 26px), monospace numeric values, inline pulsing micro-LED dot (6px).
- Color-coded indicator lights:
  - Solid green dot: GPS RTK Fix (integer)
  - Blinking amber: Weak Signal (RSSI < -85 dBm)
  - Solid red: Sensor Failure / Obstacle Braking

### Lists & Device Fleet Tree
- Alternating dark micro-stripes or transparent rows separated by `1px solid rgba(255, 255, 255, 0.04)`.
- Left-edge active accent bar (2px wide `#0080FF`) for currently commanded drone or payload gimbal.
- Dense hierarchy with embedded battery progress bars (3px height) and real-time altitude/distance readouts.

### Input Fields & Parameter Steppers
- Background `rgba(15, 23, 42, 0.7)`, border `1px solid rgba(255, 255, 255, 0.12)`, text `#F8FAFC`.
- Focus state: Border shifts to `#06B6D4` with `box-shadow: 0 0 0 1px #06B6D4`.
- Numeric parameter adjustments (flight speed, altitude ceilings) integrate monospaced value increments with steppers.

### Specialized Mission Components
- **Gimbal Attitude Gauge:** Circular pitch/roll artificial horizon with hairline vector reticles and `#06B6D4` attitude indicators.
- **Waypoint & Mission Progress Rail:** Segmented progress bar with completed legs in `#14B8A6`, active leg in `#0080FF` (animated dash), and pending targets in `rgba(255, 255, 255, 0.2)`.