# Smart Lift

A standalone, mobile-first (390px) frontend prototype for vertical lift simulation, built with plain HTML, CSS, and JavaScript using relative paths only. Open `index.html` directly in a browser to run.

## Features
- **Live Lift Shaft (G–8) beside Floor Buttons:** Displays the lift car gliding smoothly at 3 seconds per floor with a direction arrow (`↑`/`↓`), current floor badge, visible sliding doors, and markers on all requested floors.
- **Stop Sequence & Door Controls:** At each requested floor the doors open (2 s), wait (5 s live countdown), and close (2 s) before continuing. **Open Door** restarts the 5 s wait (or re-opens closing doors); **Close Door** ends the wait early unless overloaded or in maintenance.
- **Multi-Floor Scheduling (Direction First):** Select multiple floors at once. Requests are served in the current travel direction first before reversing.
- **Live Countdown ETAs:** Each selected floor displays an estimated arrival time updated every second using the same timing constants as the animation (`ANIM_TIMING`), accounting for remaining door/wait time, travel time, and earlier stops. Shown in English or Tamil.
- **Load & Passenger Limit Simulation:** Safety limit of **600 kg** or **8 persons**. Demo buttons (`+1 (75kg)`, `-1 Person`, `Reset`) sit on the main screen under **Simulation** and are enabled only when doors are open. If overloaded at a stop, doors remain open, countdown pauses, and the lift will not move until load is reduced, at which point it resumes automatically.
- **Simulated Emergency Call:** One tap on the phone button opens a clearly labelled **Simulated emergency call** screen with `calling`, `connected` (with live timer), and **End Call** states. No real phone call or external alert is placed.
- **Maintenance Mode:** Available in Settings. Pauses motion/doors while keeping pending requests intact, and resumes pending requests when turned off.
- **Accessibility & Language:** English / Tamil (`தமிழ்`) toggle, optional voice announcements (with notice when `ta-IN` voice is unavailable), Large-Text Senior Mode, High Contrast Mode, Reduced Motion, keyboard focus rings, ARIA labels, and >=48px buttons.
