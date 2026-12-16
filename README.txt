SKATE RIVALS 15 — STREET SESSIONS
=================================
Complete browser game, based on Skate Rivals 14 Connected City.
All original assets, nine districts, eleven tracks, existing game modes,
customization, local save data and the version 14 private-room server remain.

RUN
Extract the entire ZIP, keeping models beside index.html.
In a terminal from skate_rivals_pkg, run: node server.mjs
Then open http://127.0.0.1:8080 in a WebGL-capable browser.
Node.js 18+ is recommended. No dependencies or npm install are necessary.
Static HTTP hosting also works for offline gameplay. For a friend on the
same trusted LAN, see Private Free Ride in the previous release notes.
This is not an APK, IPA, public multiplayer deployment or native game engine.

STREET SESSIONS
Home > Modes > Spot Sessions: select one of the nine district-specific
challenges. Each starts in its own district. Three timed lines include
straight, cornering and four-checkpoint courses; the remaining sessions
test clean trick landings, manual balance, style, variety and rail grinds.
Spot scoring is based on actual ordered checkpoint crossings or banked
clean skill events in the correct district, not the exploration-gate score.
Harbor Flow requires three different banked trick types in addition to
700 style points. Time freezes while paused and scores are local.
Each completed spot earns bronze, silver or gold according to time taken.
Your best completion time and medal are saved per spot. The result offers
retry, next spot, all spots or continued unscored free ride.
In manual-push mode use F or PUSH to accelerate. To manual, hold NOSE or
TAIL (N/M), steer to maintain balance, and release to bank. For a grind,
jump onto an aligned rail, balance, then jump or ride off and land clean.
For cornering lines use the direction/distance hint, yellow minimap target,
and visible ground ring. Slow with CARVE before difficult turns.

RENDERING AND MOTION
- New material classes distinguish dark rough grip tape, brushed-metal
  truck parts and polyurethane tires; geometry and original customizable
  colors are retained.
- Supported fragment-derivative devices add bounded near-camera relief
  to the existing UV-aligned character material maps, with a flat fallback.
  This is texture-derived surface detail, not new photorealistic scans.
- Zero-time animation evaluations no longer overwrite an already blended
  pose. Wheel inside/outside turn velocity sign corrected.
- Character assignments remain deterministic as GLBs finish loading.
  Network races use the selected remote character when the snapshot has it.
- Free Ride chase/close/wide/deck cameras shorten against expanded building
  footprints and bank/ledge ground heights, then extend smoothly.
- Replays now include push weight, phase and yaw rate, in addition to
  existing trick, wheel and manual state.
- Graphics AUTO adjusts internal rendering scale in small increments and
  changes detail tier only after persistent frame pressure. Settings >
  Auto Frame Target selects a 60 or 30 FPS adaptation target. This is a
  target for adaptive quality, not a guaranteed frame rate or frame cap.
- Sound: material-aware rolling filter, push-foot transients, rail scraping,
  carve friction and roll/wind/rocket loop muting during pause/menu/replay.
  Settings > Surface Audio toggles the additional cues; original sound and
  music controls still apply.

VALIDATION
- Native Mesa EGL compiled and linked all nine graphics programs with
  derivative-based character relief enabled. No driver benchmark or
  full browser render was performed.
- Full mocked-DOM/WebGL simulation regression exercised all eleven tracks,
  all nine zones, menu sizes, six graphics settings, original career/modes,
  all eleven GLB rigs and material maps, replay, ramps and collisions.
  The run issued 10,218 draw calls with zero non-finite vector uniforms.
- City integration tests drove all three line routes via actual fixed
  simulation ticks, steering and braking; all completed successfully.
  Tests also covered manual banking, clean skill score vs exploration
  points, district filtering, timeout, medal save, camera obstacles,
  adaptive resolution and zero-delta motion evaluation.
- Targeted test performed five actual jump/trick input cycles and
  completed Plaza Style, checked trick variety gating and audio
  parameter/pause behavior using a mocked AudioContext.
- Test sources are included. From the extracted folder:
      npm test              (fast targeted regression)
      npm run test:city     (city routes and other integration checks)
      npm run test:full     (all tracks/assets/modes mocked rendering)
  These use Node's built-in modules; no external package install.
  They are simulation/logic checks, not browser or device playtests.
- All previous model assets are byte-for-byte preserved. ZIP integrity
  verified with Python before delivery. The v14 relay is unchanged.

LIMITS
The existing rigs, authored pose animation, local motion importer and
WebGL 1 pipeline remain; no genuine captured skating clips, neural DLSS,
ray tracing or photogrammetric character assets have been added. No real
phone, gamepad, audio-listening or interactive browser visual/FPS test
was available. Test on actual target devices before store release.

PREVIOUS RELEASE NOTES
======================
SKATE RIVALS 14 — CONNECTED CITY
=================================
A complete original game package built from Skate Rivals 13.
Existing game modes, eleven tracks, skaters, assets and local saves
are preserved. New Free Ride multiplayer is independent of the old
online race service.

RUN THE GAME
Extract the full ZIP and open a terminal in skate_rivals_pkg.
  node server.mjs
Open http://127.0.0.1:8080 in a WebGL-capable browser.
Node.js 18 or newer is recommended; the included server uses no
external packages. Static/offline hosting also works, but the private
Free Ride room feature requires the included WebSocket relay.

PRIVATE FREE RIDE
To create a local room, choose Modes > Private Free Ride > Create Room.
Friends join using the six-character room code on the same server.
For a trusted local network, the host can run the server with:
  HOST=0.0.0.0 PORT=8080 node server.mjs
On Windows PowerShell, set $env:HOST='0.0.0.0' and run node server.mjs.
Other devices on that network open the host computer's local IP
address and port 8080. Local firewalls may require explicit permission.
Use a trusted private network. An Internet deployment requires a
WebSocket-capable host and HTTPS/WSS configuration; no public server
has been deployed by this release. Do not publicly expose a development
server without an appropriate deployment and security review.

Rooms contain up to eight riders. The relay exchanges bounded numeric
movement snapshots, code-based room membership, interpolation and
disconnect cleanup. No text or voice chat is included. Rooms are
temporary and no personal profiles are stored. Remote riders are
visual/ cooperative ghosts, not authoritative competitive physics.
Race multiplayer is unchanged. A lost Free Ride connection returns
the player to solo mode in the current city.

CITY
- Nine connected districts on a 246 x 246 m rideable ground plane:
  Foundry Yard, Rivals Plaza, Tideline Park, Old Town, Vert District,
  Harbor Walk, Freight Terminal, Metro Square and Studio Park.
- Ten original ramps plus thirteen new banks/quarterpipe profiles,
  eighteen rail segments, eleven ledges, twenty-one solid building
  footprints, eighteen new district markers and six original gates.
- Seamless streets and intersections, collision-aligned buildings,
  visual skyline, map, coastal water, weather and current district.
- Each city tile uses a cached mesh; detail and model rendering are
  limited by distance and graphics settings.
- New city career contract with preservation of previous rewards.

MOTION AND CONTROL
- More consistent authored push cycle and foot placement, grounded
  foot strike, state-based quaternion blending, head anticipation and
  turn response. Original pressure, manuals and independent wheel
  simulation remain.
- Settings > City Propulsion toggles auto/manual push. In Manual Push
  mode, use F (keyboard) or PUSH (touch) to accelerate; release to coast,
  and CARVE to brake. A low-speed turn is possible at rest.
- Settings > Advanced motion clip (JSON) allows importing your own
  normalized rig-relative clips. motion-import-guide.json is an
  original example, not captured motion. Supports ride, push, air,
  land, manual and grind. The importer validates finite quaternions,
  frame count and bone names, blends angles, and runs existing foot IK.
  Imports are local for the session; no file is sent to a server.
- Actual motion-capture data must be supplied separately, with suitable
  rights and retargeted to the game's original rig. This release does
  not pretend the authored animations are motion capture.

MATERIALS
- Eleven UV-aligned RGBA character maps derived from original textures:
  bounded local detail, subtle fabric grain and per-texel material roughness.
  These are derived maps, not new scans or new character meshes.
- Detail maps load lazily for visible skaters in higher-quality modes;
  original embedded textures remain the fallback on lower settings.
- Lighting uses the existing shader system, plus more environment geometry;
  no NVIDIA DLSS, ray tracing, or photogrammetry pipeline is included.

VALIDATION
- JavaScript syntax and ZIP integrity checked.
- Real GLB assets parsed using the simulation test harness. All eleven
  skater rigs and atlas loading paths checked, all eleven tracks initialized.
- Nine shader programs compiled and linked with Mesa OpenGL ES 3.2.
- City transitions, ground heightfield, solid-wall collision, manual
  push, motion clip validation, remote interpolation, career exploration
  and original race ramps exercised by automated tests.
- Separate integration test used actual local WebSocket clients to create
  and join a room, exchange snapshots, reject implausible jumps, leave
  a room, and reject stale rooms and unrelated origins.
- Browser/device caveat: gameplay harness uses a mocked DOM/WebGL;
  shaders were really compiled using native EGL. No complete interactive
  browser playthrough, mobile frame-rate benchmark, live public multiplayer
  test or capture-session asset pipeline was performed.

The city is a substantial skate-focused game space, not a full metropolis.
The original camera/race system, music, characters and online race service
are retained. Real-time ray tracing, captured skating animation and new
photorealistic character scans require appropriate external assets and
production resources.

PREVIOUS RELEASE NOTES
======================
SKATE RIVALS 13 — NEXT-GENERATION SIMULATION
============================================
Complete web-game update from Skate Rivals 12. Keeps all previous tracks,
characters, original assets, boards, most existing modes and saved progress.
Unzip the entire archive and serve the skate_rivals_pkg directory. Keep the
models folder beside index.html. For a local desktop playtest from that folder:
  python3 -m http.server 8000
Open http://localhost:8000 in a WebGL-capable browser. For a phone, serve the
same directory on a static website and open its URL. A file:// launch may
block textures and model loading.

NEW: FREE RIDE
- Foundry Yard, Rivals Plaza and Tideline Park connect on one continuous
  246-by-78-metre rideable ground plane. There is no loading-screen transition.
- Ten ramps, six grind rails and five ledges in total. Ledge walls stop riders
  who try to enter from ground level; riders can jump onto a ledge.
- Original six Plaza gates plus six district markers. Mini-map shows position
  and district; moving traffic and pedestrians remain outside rideable space.
- Daylight, golden hour, blue hour and showers cycle every 160 seconds, with
  blended lighting, wet surface grip, procedural coast water and optional rain.
- Free Ride supports instant replay, photo composition, speed/seek controls
  and four camera perspectives using recent session recordings.

NEW: MOVEMENT
- Four separately rendered wheels, differential rotation during turns,
  wheel inertia while airborne and unloaded axle during manuals.
- Nose/tail manuals use board rotation around the loaded axle, balance
  correction and clean exits. Arm, hip and leg weight shifts support the pose.
- Optional charged ollies (Settings > Jump Control): hold and release the jump
  input for variable height. Default TAP remains familiar for existing users.
- More consistent swept ramp landing checks and only banked rail exits count
  toward career grind progress.
- In offline races and Free Ride, keyboard N = nose manual, M = tail manual;
  hold left/right to balance, release the manual button to bank. Set Controls
  to Buttons for additional mobile nose/tail controls in races. In Free Ride
  all touch buttons are visible by default. Use Settings for jump control.
- Controller support: left stick steering, south button jump, west trick,
  east boost, left bumper brake, triggers manual (standard browser mapping).
  Controller availability depends on hardware and browser support.

NEW: CAREER
- Six persistent contracts for district exploration, landed tricks, manual
  duration, clean rail exits, finishing races and banked style. Claim each
  completed reward exactly once for in-game coins and a career rank.
- The main menu has direct Career and Free Ride shortcuts.
- Existing championship, elimination, trick battle, crew race, district tour,
  route editor, endless, weekly event, tutorial, garage and online race remain.
- No new online server or network protocol; online race compatibility retained.

VALIDATION
- JavaScript syntax checked.
- Previous game assets retained byte-for-byte.
- Real GLBs parsed with the automated test harness. All 11 track and 11 rider
  assets exercised. Existing game modes, ramp launches, rail entry/exit,
  land/bail handling, replay and the garage tested.
- New district transitions, pressure release, career reward idempotency,
  manual balance, climate phases and replay restoration tested.
- All nine shader programs compiled and linked with Mesa OpenGL ES 3.2.
- The tests use a mocked DOM/WebGL browser harness and native shader compiling;
  they do not substitute for a real browser/device playthrough. No mobile
  FPS benchmarks or live multiplayer tests were performed.

LIMITATIONS
This is an original browser game upgrade using existing models and procedural
animation, not a commercial motion-capture/photogrammetry production. The
connected district space is a larger free ride park, not a full city. No
new multiplayer free-roam or matchmaking service is implemented, and the
existing original music and character models are retained. The new water
and rain are simulated rendering effects, not hardware ray tracing or DLSS.
The physical mechanics remain arcade/simulation hybrid approximations.

PREVIOUS RELEASE NOTES
======================
SKATE RIVALS 12 — FLOW & CONTACT
================================
This is a full playable update to Skate Rivals 11 Cinematic Realism.
Existing skaters, original assets, eleven race tracks, save format,
game modes, and online integration are preserved.

NEW IN VERSION 12
- Articulated concave skateboard, grip, layered wooden deck, axles,
  truck lean and four separately rotating wheels, with independent board
  and rider rotation in tricks. Original board models remain selectable.
- Procedural foot contact and stance, pushing, steering weight transfer,
  suspension-like knee compression and landing recovery on the original rigs.
- Fixed 60 Hz simulation, improved vertical integration and surface grip.
  Trick rewards are pending until a landing; missed landings clear them.
- Physical ramp profiles and lip launches in offline races and Plaza,
  two Plaza grind rails with jump exit, improved reactions and rail scoring.
  Online races retain the older ramp behavior for protocol compatibility.
- Five rival behavior styles, improved obstacle avoidance, four gameplay
  camera presets, reduced camera motion option, improved replay interpolation,
  and terrain-sensitive rolling sound.
- Interactive 3D garage preview with drag rotation, wheel and truck colors,
  and original board option; updated home navigation and direct Plaza access.
- Four packed procedural relief/roughness textures derived from the existing
  road, concrete, grass and sewer art, plus decorative Plaza activity.
  Quality presets and lower-end rendering fallbacks remain available.

HOW TO RUN
Extract the entire ZIP. Serve the skate_rivals_pkg directory as a static
website, keeping index.html and the models folder together. For local
testing with Python, open a terminal in skate_rivals_pkg and run:
  python3 -m http.server 8000
Then open http://localhost:8000 in a WebGL-capable browser. For phones,
publish the directory to a static web host and open its URL. A file://
launch may block model loading. Touch controls and graphics settings are
available, including Balanced, Performance and Battery Saver.

VALIDATION AND LIMITS
Automated simulation tests and actual GLB parsing were performed with a
mock browser/WebGL interface. All eleven rig assets loaded; all eleven
tracks initialized and rendered in the harness. All nine shaders compiled
and linked using Mesa OpenGL ES 3.2, and a standalone board render was
checked. No full live-browser playthrough, phone performance benchmark or
live multiplayer session was performed. These are procedural animations,
not motion capture, and the new materials are not photogrammetry or actual
NVIDIA DLSS. Existing career and multiplayer systems are retained rather
than replaced by a new backend or open-world game.

PREVIOUS RELEASE NOTES (retained for reference)
===============================================

SKATE RIVALS 11 — CINEMATIC REALISM
==================================
Complete updated web-game package, built directly from Skate Rivals 10
Contact Control. All previous game assets, controls, movement and modes,
save format and existing multiplayer integration are retained.

WHAT IS NEW
- Shared GGX-style direct-light and Fresnel material shading for tracks, props,
  boards and rigged riders; hemisphere lighting and outdoor sky environment
  highlights. Material parameters are artist/inferred values, not new scans.
- Surface-specific roughness, wet patches, textured relief and higher-frequency
  wear on road, concrete and sewer materials, with distance fading.
- Smooth highlight rolloff, atmospheric perspective, sky-light glow and subtle
  fabric grazing sheen.
- CINEMATIC preset in Settings > Graphics: higher pixel cap (2.6 megapixels),
  up to 1536px directional shadows, spatial edge-aware antialiasing,
  contrast-limited sharpening, restrained bloom, vignette and colour grade.
- Optional depth-based screen-space contact occlusion on compatible devices.
  If the depth attachment is unavailable or incomplete, the colour-effects
  pass uses an ordinary depth renderbuffer. If that fails, direct rendering
  remains available. Depth contact shading is hidden in preview panels.
- Plaza now has a textured sky and a cached directional shadow map for static
  scenery. Rider contact shadow in Plaza is retained.
- Power-of-two texture uploads preserve existing NPOT textures while allowing
  mipmapping; supported devices use anisotropic filtering for model surfaces.
- Auto, Realism, Balanced, Performance and Battery Saver remain. Lower quality
  tiers use a cheaper lighting branch and retain earlier pixel/LOD budgets.
  Reduced Effects still suppresses bloom and grading. No engine migration.

RENDERING NOTE
This is a conventional WebGL rendering upgrade inspired by the goal of
photorealistic game imagery. It is NOT NVIDIA DLSS 5, has no neural rendering,
frame generation, temporal reconstruction or hardware ray tracing, and uses
the original geometry and texture source assets. Actual quality and FPS vary
with GPU/browser; choose Auto for most phones and Cinematic for capable devices.

START PLAYING
1. Extract the ZIP.
2. Open a terminal in skate_rivals_pkg and run: python3 -m http.server 8000
3. Open http://localhost:8000 in a modern WebGL browser.
4. In Settings > Graphics select CINEMATIC for the maximum visual setting
   or AUTO for adaptive quality. Realism retains most material enhancements
   with a lower pixel budget and no screen-space contact pass.
   Serve via HTTP rather than opening index.html as a file, so model and
   animation requests load correctly. Phone play requires serving the folder
   over HTTP from a computer or deploying it to static hosting.

VALIDATION
- Six inline JavaScript scripts parsed successfully with Node.
- All eight GLSL programs compiled and linked in a real Mesa EGL/OpenGL ES
  context. The new post shader was actually drawn into an offscreen surface
  with test colour/depth textures: a contact pixel darkened from 110 to 100
  (8-bit luminance), while an unoccluded pixel stayed unchanged.
- Simulated DOM/WebGL orchestration exercised game boot (11 tracks), the menu
  in six quality selections, practice start/update/render, Plaza shadow
  generation/caching and disabling, and Battery Saver. These were smoke
  tests with mocked graphics calls, not a full live browser playthrough.
- Separate simulated depth-extension unavailable/incomplete fallback runs
  passed. No actual phone, full browser visual inspection, online server,
  performance benchmark, or multiplayer session was available for testing.
- Original asset bytes unchanged; ZIP integrity verified.

Earlier release notes and original instructions follow.
------------------------------------------------------

SKATE RIVALS 7 — ULTIMATE POLISH PASS
Built from the extracted 6.0 Performance & Plaza source tree.
New: three session objectives in Plaza; only clean landed tricks count;
buffered Plaza jumps; batched save writes with pagehide flush; frame-rate
independent rain; reduced-motion rain suppression; earlier adaptive quality
fallback. Existing tracks, assets and modes retained.
Validation: six inline scripts passed Node syntax checks; objective logic
tested for one-time completion. No live browser or device test performed.
This is a targeted polish pass, not a new renderer or online backend.
See the original instructions below.

SKATE RIVALS 6.0 — PERFORMANCE & PLAZA EDITION
================================================

This is a complete updated web-game package. Extract all files and run a local
HTTP server from the skate_rivals_pkg directory (see original instructions below).
The original save key, characters, career, tracks, online integration and modes
are preserved. No APK, backend or deployed website is included.

NEW IN 6.0
- 45 static 3D assets now have two genuine mesh-simplified levels of detail.
  Full-detail geometry is retained. Mid LOD contains 588,405 triangles versus
  1,634,535 in the original meshes (64% fewer); far LOD has 196,115 (88% fewer).
  These are aggregate asset geometry counts, not measured FPS or whole-scene
  reductions. The LOD_REPORT.json lists each modified asset's triangle counts.
  The renderer selects LOD by apparent size, quality level and shadow pass.
- Five graphics settings: Auto, Realism, Balanced, Performance, Battery Saver.
  Auto adjusts both down and up, with a recovery delay. Pixel budgets, shorter
  draw ranges, cheaper shadow updates and disabled bloom on lower settings
  reduce rendering work. Original model textures are retained in the files;
  static textures are capped at 1024px at upload and rig textures at 2048px.
  The ZIP is larger because the original meshes and extra LODs are included.
- Material-specific roughness and metal response, approximate environment
  highlights, and corrected normals for nonuniform scaling. This is an improved
  WebGL lighting model, not full physically based reflections or ray tracing.
- Prioritized asset loading, bounded concurrent model requests, texture fallback
  fixes, WebGL context loss recovery and lower idle/pause rendering frequency.
- Improved airborne steering and landing pitch, more pronounced carving lean,
  corrected touch trick tap and pause input reset. Keyboard and touch retained.
- Deck Studio in Shop > Boards: cosmetic tint and preferred neutral air trick.
  Directional tricks remain available. Preferences are saved locally.
- Skate Plaza in Modes: a bounded 84m x 84m free-roam 3D practice arena, four
  ramp zones, six discovery gates, local style record, independent steering,
  jumping, boost, braking and trick scoring. It is a small free-roam prototype,
  not an unrestricted city. Hold left/right to turn; jump and trick buttons or
  gestures; hold carve to brake. Ramps trigger jumps near their centers.
- Improved focus visibility, control contrast and mode-card readability.

VALIDATION FOR 6.0
- All inline JavaScript passed Node syntax checks.
- Eight shader programs compiled and linked in an OpenGL ES 2 context.
- All 80 GLB files and 90 generated LOD meshes passed structural/index checks.
- Browser DOM test with mocked WebGL and local asset responses verified three
  actual GLB LOD loads, near/far selection, seven simulated mode sessions,
  Plaza steering/jump/trick/gate/pause/menu, five graphics options, deck tint
  and trick preference. No JavaScript page errors were observed in those tests.
- Full WebGL browser rendering was unavailable; visual quality, real FPS,
  physical phone touch, online connectivity and device thermal performance
  still need real-device testing. Online backend and true online crew races
  were not changed. No FPS target is claimed.

PREVIOUS EDITION INSTRUCTIONS (still applicable unless superseded above)
======================================================================
SKATE RIVALS 5.0 — NEXT GENERATION
Created by Vicken Sawmynaden
================================

HOW TO PLAY
1. Extract the complete ZIP. Keep the models folder beside index.html.
2. From the directory containing index.html, run:
       python3 -m http.server 8000
3. Open http://localhost:8000/ in a WebGL-capable browser.
Opening via file:// is not supported because the game fetches 3D assets.
For mobile, serve the folder via HTTP(S) or use the existing app wrapper.
This is a web-game package, not an Android APK or iOS IPA.

CONTROLS
A/D or Left/Right: steer | Space/W: jump | Shift/X: boost | T: trick
Hold C: powerslide/brake | P/Escape: pause.
T while steering left/right selects a direction-related trick.
During grinds, use left/right to keep the balance indicator near the center.
Jump out of the rail and land clean to bank style points.
Touch: hold sides to steer; swipe up to jump; tap in the air to trick;
swipe down to boost. Settings > Controls > Touch Buttons reveals dedicated
Steer, Jump, Boost, Trick and Carve controls. Swipe Lanes is also available.

NEW MODES (Home > Modes)
- Elimination: the last active skater drops out every 15 seconds. Stay in.
- Trick Battle: 60 seconds of ramps and grinds. Only banked clean landings
  count toward style score; repeated tricks score less. AI opponents compete.
- Championship: three rounds on different original tracks, cumulative
  standings and a persistent title count. Three wins unlock Cup Master.
- Crew Race: offline three-versus-three team racing with AI riders.
- District Tour: a new sequenced urban downhill route with six discovery
  gates; steer into each marked gate to discover that neighborhood.
- Track Studio: select an environment, seed, hazards, weather and 2–8
  segments (surface, length, turn and grade). Test ride or race AI.
  SHARE CODE is a text code that another player may import locally.
- Free Skate and original interactive training remain available.

GRAPHICS
Realism Edition material and texture upgrades are retained.
New 1024px / 512px directional shadow map with 3x3 filtered sampling
casts shadows from terrain, models and animated characters in supported
quality modes and outdoor sections. Battery saver uses contact shadows.
Dynamic shadow toggle in Settings. Soft shadows remain as fallback.
Day-to-night lighting and sky crossfade on District and optional custom
courses; choose Clear, Rain or Day/night cycle in Track Studio.
The selected skater performs a 3D skating/trick sequence behind the
main menu, using the selected environment and original model assets.
New offline deck handling profiles, carving/braking, rail balance,
directional tricks and style banking add control and skill depth.

REPLAY DIRECTOR / PHOTO MODE
Pause a solo run or finish one, then choose Replay or Photo Mode.
The director stores up to about 12 seconds of recent gameplay in memory
and may select a recent highlighted trick clip instead. Play/pause,
0.5x/1x/1.5x playback, position slider and four camera choices are available.
Photo Mode freezes the run. SAVE PHOTO exports the rendered canvas as PNG
if supported by the browser. Replay is local and does not change records.

COMPATIBILITY
Original 11 tracks, Race, Endless, Ghost, Weekly Event, characters,
board/outfit customization, progression, save key and online service
integration remain. New modes are offline, with local championship and
style records; custom results do not submit to the original leaderboards.
All assets and included soundtracks are local to the package.
Online features require the existing game service; no server modifications
were made. Crew Race is not multiplayer team networking.
District Tour uses the downhill-track architecture, not an unrestricted
open-world city. The original WebGL engine was expanded in place rather than
migrated to Three.js, Babylon.js or Unreal. Wet highlights are approximate
surface lighting, not physically accurate mirror reflections.

VALIDATION
Inline JavaScript syntax checked; eight shader programs compiled and linked
against a real OpenGL ES 2 driver. Simulated gameplay/render-path checks
covered existing modes, six skaters, jumps, landings, boost meter, practice
rails, elimination, style scoring, championship progression, crew scoring,
district checkpoints, editor code round-trip, replay/photomode state,
shadow map path and graphics settings. ZIP and asset structures validated.
A live browser executable was not available in the execution environment;
visual quality, mobile FPS, touch input, actual PNG download and live
multiplayer need browser/device playtesting prior to release.

Version 9: experimental two-bone leg IK for ankle height alignment, smoother plaza steering, stricter trick landing, menu accessibility and touch targets. JavaScript syntax checked. Browser/device verification outstanding.

10.0 CONTACT AND CONTROL PATCH
Per-rider stance state, full rig retained during roll, crouch during roll, lean clearance, reduced airborne steering, and Plaza rolling/wind audio including pause muting. These are arcade simulation refinements, not independent rigid-body wheel physics. Board assets are single meshes; individual wheel articulation requires separate geometry. Browser smoke test attempted but local navigation was blocked; no visual or mobile validation. Online backend unchanged.
