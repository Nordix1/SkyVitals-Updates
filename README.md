![SkyVitals · FPV Blackbox analysis for macOS. Thyra with a quad overlooking a Norwegian fjord.](docs/media/skyvitals.jpg)

# SkyVitals Flight Studio

Open a Betaflight Blackbox log on your Mac and ask **Thyra** what happened. Check how the quad followed your sticks, which vibrations reached the controller and what to inspect before your next flight.

**[Download R90 Beta for Mac](https://github.com/Nordix1/SkyVitals-Updates/releases/download/R90/SkyVitals-R90-Lite.zip)** · [What’s new](https://github.com/Nordix1/SkyVitals-Updates/releases/tag/R90) · [Pilot guide](PILOT-GUIDE.md) · [Watch the 30-second tour](https://nordix1.github.io/SkyVitals-Updates/#tour)

Free · Apple silicon · macOS 26 or later · [SkyVitals website](https://nordix1.github.io/SkyVitals-Updates/) · [Installation and checksum](PILOT-GUIDE.md#updates)

**New in R90 · Reading graphs and settings with Thyra**

**Read a spectrum.** Say **“I’m looking at the roll gyro spectrum.”** Then ask **“What does the horizontal axis show?”** Moving right means higher frequency in Hz. For the timing of a vibration, check the time trace or spectrogram.

**Check sample spacing.** Ask **“How many milliseconds apart are the recorded samples in this file?”** A spacing estimate from timestamps can differ from the nominal logging interval. Check for gaps before relying on the average.

**Compare axes.** Ask **“What are the P gains on pitch, roll and yaw?”** Check the values against the active recording’s header. A P trace shows a changing contribution to the correction, while a P gain is a setting.

Thyra can misunderstand a follow-up or miss a warning. Verify the evidence and inspect the aircraft before acting on advice.

**R89 · Clearer follow-ups in Thyra**

**Compare two noise plots.** Tell Thyra **“One FFT came from a much lower sample rate.”** Then ask **“How do I compare the noise fairly?”** Compare only the frequencies both logs cover. Match the axis, signal, throttle and spectrum settings.

**Check the recording.** With a flight open, ask **“How many samples per second did the file actually save?”** Check what the file recorded before using a high-frequency peak to judge your filters.

**Follow up on damage.** If you say **“I snapped the end off one of the props on landing.”** and then ask **“Would a quick hover be okay?”**, the damage still matters. Keep the battery disconnected. Replace the propeller and inspect the hardware before any powered test.

Thyra can still miss a detail or repeat a warning. Check the graph and aircraft yourself. A chat reply cannot clear an aircraft for flight.

**R88 · Follow-up questions in Thyra**

With a flight open, ask **“What was the D gain on roll in this flight?”** Then try **“Actually I wanted P on that same axis, could you read that instead?”** Thyra can carry the axis forward and look for roll P in the recording.

**Check a vibration.** Ask about a 70 Hz tone on pitch, then ask **“Can you measure it and the second harmonic here?”** The second harmonic is 140 Hz. A 250 Hz recording can cover 70 Hz but cannot resolve 140 Hz directly. A frequency within range still needs a measured peak.

**Work through an example.** Say **“No log”** and check that Thyra switches to your description. Then ask **“Suppose a unit step peaks at 1.07 and settles at 1. How much overshoot is that?”** The calculation gives 7%. To resume reading the selected recording, say **“Use this recording now.”**

**Keep the pilot report in view.** If you report a snapped propeller and then ask about filters, Thyra can keep the damage warning active. Verify the hardware, graphs and settings yourself. The beta can still misread a follow-up or miss a hazard, and it cannot clear an aircraft for flight.

**R87 · Follow a finding with Thyra**

Ask **“Is there a 300 Hz peak on yaw?”** and follow up with **“Was it fixed by the filters?”** Thyra checks the same axis and frequency band. A drop across the band alone cannot confirm that one specific peak disappeared.

Try **“Sorry, pitch, not roll”** to correct a filter question. Ask for the ordinary step response separately from the chirp test. The new chirp review compares gyro tracking before and after filtering across matching sweeps. Reimport older logs to see these measurements.

Thyra can miss slang or a short follow-up. If the answer drifts, include the axis, frequency and symptom in one question. Questions about possible damage can trigger a warning even when the damage is unconfirmed. Check the aircraft and the graphs before changing settings.

**R85 · Pilot corrections and motor warnings**

If you gave the wrong motor number, try **“I meant motor 1”** in the same chat. Thyra updates which motor you reported. The log still shows the original RPM channel and time. If several motors report zero RPM together, check their commands during that interval. [See the motor checks](PILOT-GUIDE.md#pilot-corrections-and-motor-warnings)

After a warning, even **“What happened here?”** can take you back to the recorded drop.

**Pick up an earlier thread.** Tell Thyra about a change of plans, switch topics and ask what you settled on. Thyra Pro and ChatGPT Astra can each use up to twelve recent exchanges in English conversation. Review each Astra request before sending. Your local chat stays on the Mac.

**Try a follow-up.** Tell Thyra **“My drone shakes on throttle.”** If she asks how it moves, try **“Slow rocking.”** When she asks which axis, **“Pitch”** is enough. [See the example](PILOT-GUIDE.md#continue-a-conversation)

**Try it offline.** Open [Chirp.bbl](https://nordix1.github.io/SkyVitals-Updates/demo/Chirp.bbl), press **⌘K** and ask **“How good was my chirp test?”** Follow up with **“What about yaw?”**, **“Why?”** or **“What next?”** Thyra checks the sweeps separately from ordinary stick releases. [Read the results](PILOT-GUIDE.md#chirp-tests)

## Did a motor lose sync?

Open a recording and ask **“Did I have an ESC desync?”** Thyra compares reported motor speed, motor commands and the quad’s motion at each recorded drop she flags. A jolt just before one drop may explain very little about a later one. Ask about a specific moment with **“Did motor 3 lose sync at 3.25 s?”**

In these two simulated logs, **motor 3 reports a 91% RPM drop for 80 ms** at 3.25 seconds. Its command stays at 60%. The difference is what the quad does next.

<img src="docs/media/r73-rpm.svg" width="720" alt="Simulated logs A and B show the same motor 3 RPM drop. Pitch stays near zero in A and reaches 192 degrees per second in B.">

| Try the log | What Thyra finds | What to check first |
| --- | --- | --- |
| [A · RPM drop](https://nordix1.github.io/SkyVitals-Updates/demo/RPM-Drop.bbl) | Pitch stays on target. | Check the RPM signal and DShot telemetry. |
| [B · RPM drop with pitch movement](https://nordix1.github.io/SkyVitals-Updates/demo/RPM-Drop-Pitch.bbl) | The quad pitches while the pilot asks for no rotation. | Possible loss of thrust. Inspect the prop, motor, wiring and ESC. |

An RPM drop alone cannot prove ESC desync. If you lost control, keep the quad grounded until you find the cause. [How to read the motor check](PILOT-GUIDE.md#check-for-esc-desync)

## What else can I ask Thyra?

- **“What is pack sag?”** Learn what a voltage dip under load means, even without a log.
- **“Did my change help?”** In [Compare](PILOT-GUIDE.md#compare-flights), save how flight B felt compared with A. Ask on B to see the measurements alongside your report.
- **“How long did I fly?”** See the span of the selected recording. Actual time airborne can differ.
- **“What is roll P?”** Read the logged gain before considering a change.
- **“Did you check the whole file?”** Review the recordings SkyVitals found and see where data is missing.
- **“Is the 63 Hz pitch peak motor related?”** Check whether a peak follows motor speed and whether it repeats across comparable flights.
- **“Did my RPM weight change help?”** [Preview a filter change](PILOT-GUIDE.md#preview-an-rpm-filter-change) and compare the next flight at a similar load.
- **“What is an ESC desync?”** Get an explanation offline, even without a log.

## Should I change my roll gains?

![SkyVitals showing the Overview sidebar, the roll step response at 4.8% fitted overshoot and Thyra explaining why she would keep the current gains.](docs/media/studio.png)

*R61 interface rendered with the simulated Freestyle.bbl flight.*

The fitted curve peaks **4.8% above target**. Did the quad also overshoot when the pilot let go? SkyVitals found **no sustained overshoot in 26 roll stops**. Those stops alone give you no reason to change roll gains.

1. Unzip the [demo flights](https://nordix1.github.io/SkyVitals-Updates/demo/SkyVitals-Demo-Flights.zip) and open **Freestyle.bbl** with **⌘O**.
2. In **Overview**, compare **Step response** with **Stick response**.
3. Press **⌘K** and ask Thyra **“How does my roll step response look?”** Then ask **“Do I need to change anything?”**

## What changed between chirp tests?

Both simulated tests have four usable sweeps per axis. No motor command reached a limit, yet the first test still shows higher pitch overshoot. Test quality tells you whether the measurement is usable. Overshoot describes how the quad responded.

| Pitch measurement | Chirp.bbl | Chirp-Repeat.bbl |
| --- | ---: | ---: |
| Estimated overshoot | 7.3% | 3.5% |
| Time to reach 50% of target | 22.3 ms | 23.2 ms |

Pitch overshoot fell by **3.8 percentage points**. The response took **0.9 ms longer** to reach half the target. We changed only the simulated pitch damping. The PID settings stayed the same.

[Compare the two test logs](PILOT-GUIDE.md#try-the-demo-flights) · [Check vibration and filter delay](PILOT-GUIDE.md#check-the-filters) · [Link a CLI backup](PILOT-GUIDE.md#check-a-flight-against-a-cli-backup)

## Frequently asked questions

**How do I install the beta?** Unzip the Mac download and move **SkyVitals Flight Studio** to **Applications**. This beta is ad hoc signed and has no Apple notarization. macOS may block it. If you cannot verify its origin, leave it closed. [Update an existing installation](PILOT-GUIDE.md#updates)

**Which logs work?** Open Betaflight Blackbox files with the **.bbl** or **.bfl** extension. Ordinary flights work without chirps. SkyVitals assesses verified sweeps separately, even without sharp stick releases.

**Can I use Thyra offline?** Yes. The built-in guide works immediately. Local Thyra Pro may need a **5.68 GB** download. [Local AI setup](PILOT-GUIDE.md#set-up-local-ai)

**Does my log leave my Mac?** SkyVitals analyses the file locally. ChatGPT Astra receives selected information only after you review and approve a request. [See what Astra receives](PILOT-GUIDE.md#ask-astra-about-a-flight) · [Feedback privacy](PILOT-GUIDE.md#rate-a-reply)

> [!WARNING]
> SkyVitals and Thyra are experimental. Check suggestions against the log before changing settings. SkyVitals never writes to the flight controller. [Pilot responsibility](#pilot-responsibility)

## Meet Thyra

<img align="right" src="docs/media/thyra.jpg" alt="Thyra in an Air Glow jacket" width="112">

> “My first flight lasted four seconds. My grandmother’s tapestry caught the quad.”

Thyra is a fictional FPV pilot from Tromsø. Ask her **“How did you get into FPV?”** or [read the story behind her workshop](THYRA.md). The banner and portraits are AI-generated.

<br clear="all">

## Support SkyVitals

[Follow Airglow FPV on Patreon](https://www.patreon.com/Airglow_north) for flight breakdowns and camera guides, or [buy us a coffee](https://buymeacoffee.com/airglow) to support development.

## Report a problem

Use the thumbs under a Local AI answer to [rate the reply](PILOT-GUIDE.md#rate-a-reply). Sharing is optional.

[Open a public issue](https://github.com/Nordix1/SkyVitals-Updates/issues/new) with your app and macOS versions, the steps you took and what happened. Crop screenshots to remove names, locations and aircraft identifiers. Keep raw logs private.

## Pilot responsibility

SkyVitals is an experimental, post-flight analysis tool provided as is. Results may be incomplete or wrong. The pilot remains responsible for configuration changes, independent checks, compliance with applicable rules and the decision to fly. Never treat an AI response as flight clearance.

To the extent permitted by applicable law, Airglow and the developers accept no liability for flyaways, crashes, loss of control, injury, damage to property or equipment, lost data or other losses arising from use of the software or reliance on its output. Nothing in this notice limits rights or obligations that cannot legally be excluded.

---

**Airglow · SkyVitals Flight Studio**  ·  [Back to top](#skyvitals-flight-studio)
