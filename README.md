![Air Glow · SkyVitals Flight Studio for macOS. Example roll gyro measurement before and after filtering.](skyvitals.png)

# SkyVitals Flight Studio

**What happened when you let go of the stick?** Open a Betaflight Blackbox log on your Mac, find the exact moment, then compare the pilot command with the gyro response. Ask Thyra about the same flight with **Local AI** or **ChatGPT Astra**.

[Download R61](#first-launch) · [Meet Thyra](#meet-thyra) · [Local AI or ChatGPT Astra?](#local-ai-or-chatgpt-astra) · [When to stop tuning](#when-to-stop-tuning) · [Read a flight](#read-a-flight) · [Check the filters](#check-the-filters) · [Ask Thyra](#ask-thyra) · [Rate a reply](#rate-a-reply) · [Updates](#updates) · [Report a problem](#report-a-problem) · [Airglow FPV on Patreon](https://www.patreon.com/Airglow_north)

> [!IMPORTANT]
> **Thyra chat is in early beta.** She can misunderstand simple questions, lose track of the axis or give an incorrect answer. We’re still working on how she understands follow-ups and explains the graphs. Check her answers against the recorded data before changing any settings. Never use a chat reply to decide whether it’s safe to fly.
>
> If a local answer misses the point, use **👎** below the reply. Sharing is optional. [See what a rating sends](#rate-a-reply).

> [!WARNING]
> **Experimental software under active development.** SkyVitals and Thyra can make mistakes, miss faults or misinterpret a log. A graph or an answer cannot establish that an aircraft is safe to fly. You are responsible for your aircraft, settings and flight decisions. Read the [pilot responsibility notice](#pilot-responsibility) before use.

![Overview showing the Step response, Stick response and Flight timeline buttons above a fitted roll curve](step-response.png)

*Step response in R29. The curve peaks at 110.2% of target, then comes back close to the dashed line. The 291 windows support a fit. This recording has no qualifying stick stops, so it can’t tell us whether the quad bounced after a stick release.*

## First launch

**[Download SkyVitals R61 Beta for Mac](https://github.com/Nordix1/SkyVitals-Updates/releases/download/R61/SkyVitals-R61-Lite.zip)** · 0.105.0 (build 138) · [Release notes and checksum](https://github.com/Nordix1/SkyVitals-Updates/releases/tag/R61)

Already using R27 or later? Open SkyVitals online and choose **Install and Restart** when prompted. Your saved flights and verified local model stay on this Mac. See [Updates](#updates) for earlier versions.

For a new installation, expand the ZIP, move **SkyVitals Flight Studio** to **Applications** and open it. You need an Apple silicon Mac running macOS 26 or later. This beta is locally signed and has no Apple notarization. macOS may block it. If you cannot verify the build’s origin, leave it closed.

## Meet Thyra

<img align="right" src="thyra-portrait.jpg" alt="Thyra in her black Air Glow jacket" width="138">

**“My first flight lasted four seconds. My grandmother’s tapestry caught the quad.”**

Thyra is SkyVitals’ fictional FPV copilot from Tromsø. She’s direct about the evidence and has a dry sense of humour about her flying. Click her portrait in **Ask Thyra** or choose **Flight → Meet Thyra** to visit her Air Glow workshop and [read the legend](#the-legend-of-thyra).

Try **“How did you get into FPV?”** followed by **“What happened next?”** You can also ask **“Hvem er du?”** and **“Fortell mer.”** Recognised story questions use the same answers on your Mac in both modes, even when you’ve selected Astra. They send no flight data.

<br clear="all">

## Local AI or ChatGPT Astra?

Choose how Thyra answers on first launch. You can switch inside **Ask Thyra**. Both modes use the same flight measurements, calculated on your Mac. Astra receives guidance to use Thyra’s voice, explain what the log shows first and say when evidence is missing. Explanations can differ between modes.

| | Local AI | ChatGPT Astra |
| --- | --- | --- |
| Try asking | “Are my filters doing their job?” | “Why can a peak remain after filtering, and which traces should I compare?” |
| How it works | Uses the built-in tuning guide and your flight data. Works offline. | GPT-6.3 Astra interprets selected evidence after you review and send a request. Requires internet access. |
| Setup | No account needed. Local Thyra Pro may download once. | Sign in with ChatGPT. No API key or Astra model download. Access and usage depend on your account and workspace. |

### Ask Astra about a flight

1. Choose **Use ChatGPT Astra** and sign in with ChatGPT in your browser. SkyVitals keeps your login in memory until you sign out or quit. Keychain access is optional. To reuse or save a login, choose **Use or save a login in Keychain**. Signing in sends no flight measurements.
2. Select a flight and axis. In **Ask Thyra**, choose an available reasoning level and type your question. Higher levels can take longer and use more of your ChatGPT allowance or credits.
3. Read the preview. Choose **Edit** to change your question or **Send to Astra** to approve this request. OpenAI receives your question, the selected axis, a summary of readings and checks across axes, relevant guide notes and up to three earlier eligible Astra exchanges. The app excludes the original Blackbox file and your private Local AI conversation. Keep personal details out of your question.
4. Compare **Measured facts** with the interpretation. SkyVitals reconstructs the cited values from your recording. Ask about pitch filter delay and Thyra can offer to open the matching graph when available. You choose whether to open it.

**Which answer should I trust?** SkyVitals calculates the filter and tune ratings locally. Those ratings control direct assessments, and the app substitutes its own assessment if it detects a conflicting recommendation. Astra cannot clear a protective warning or change your flight controller settings. An explanation can still be wrong. Check the selected flight, axis and graph before acting.

**If Astra is unavailable**, select **Local AI** in the same chat. Switching modes does not resend a question. For a symptom without a recording or an incident review, use Local AI. You can sign out from the Astra account controls.

### Set up Local AI

Choose **Use Local AI** to use the offline guide immediately. SkyVitals checks for a compatible local Thyra Pro model. If needed, it downloads **5.68 GB** from Hugging Face and verifies the file. Allow at least 6.2 GB of free storage plus room for logs. We recommend 24 GB of unified memory for Thyra Pro. If setup stops, use **Retry** or **Retry setup** in **Local models**. The app respects an existing offline-only preference.

**Teach Local** lets you save a short phrase that brings up a reviewed SkyVitals guide note. You can manage or forget it in **Thyra models**. Astra replies do not automatically train the local model.

## When to stop tuning

Ask “How are my filters?” and “Is my tune good enough?” separately. Then ask “Am I done tuning?”

| Result | What it means for the pilot |
| --- | --- |
| 🟢 **Good** | The evidence supports leaving these settings alone for the flying you recorded. |
| 🟡 **Needs attention** | Thyra found a specific issue, such as repeated reversals after comparable stops. Inspect the relevant trace before changing gains. |
| 🔵 **Chirp measured** | Verified repeated sweeps support a separate tuning assessment, even without sharp stick releases. |
| ⚪ **Insufficient evidence** | The recording leaves the question open. A missing measurement alone gives you no reason to retune. |

Ordinary turns can show good tracking even when the log has few sharp stops. A 5% tolerance, 40 ms timing criterion and three stops per axis are engineering checks. They do not define success for every quad. A smooth turn still leaves hard braking untested. Review any motor or protective event in **Log checks** first.

When both results are Good, motor temperatures stay normal and handling feels right in your usual flying, save that profile as your reference and enjoy flying.

### Tuning with or without chirps

Open an ordinary Blackbox flight to check tracking and stick releases. For repeated chirps, **Overview** shows estimated overshoot, a verdict for each axis and a **Next flight** recommendation. **Recheck** means a motor command reached a limit. **Show details** opens the timing, recovery, motor, vibration and PID measurements. For older flights, choose **Refresh Chirp measurements from the original log**.

Ask Thyra “What should be adjusted?” A supported trial names one control and shows the current and proposed values. A test setting changes the sweep itself. Keep gains unchanged for that test and start a fresh comparison at the new amplitude. Back up your profile before changing anything. SkyVitals never writes to the flight controller.

To compare flights, import repeated tests from the same quad. Ask “What improved since the last flight?” and check the flight order. Several simultaneous setting changes can obscure which change helped.

## Read a flight

1. Press **⌘O** or choose **Open log** and select a Blackbox recording. If the file contains multiple flights, check the flight number before reading the graphs.
2. Start with **Overview**. Read **Next step** or **Review before tuning**. Use **Ask Thyra why** to check the evidence. For older reports, choose **Refresh measurements** with the original log available.
3. Click a category in the left sidebar to see its views. Choose **Overview → Flight timeline** to explore the full recording. Choose **Expert mode** for Filter Lab, Log channels and Reference plots.

### What to check in R61

Open a flight and ask Thyra **“What should I change?”**. Follow up with **“Why?”**, **“How much?”** or **“How do I know it worked?”**. If a check comes first, Thyra explains what to verify before suggesting a settings change.

- **Battery dips.** A large percentage drop can trigger a warning even when five other dips reached lower voltages. The check also catches short drops near the end of a throttle burst.
- **Motor vibration.** When a higher motor harmonic could appear below 100 Hz at the recorded sample rate, Thyra flags the ambiguity and holds the filter suggestion. Ask about a specific motor to see whether the evidence matches it.
- **Ordinary flights.** Repeated copies of a stick release count once. Thyra checks both directions under similar load before suggesting a PI change. Smooth Angle inputs still count for tracking.
- **Chirp tests.** A weak response can show very little overshoot. SkyVitals now calls out that weakness and distinguishes a change in sweep strength from a PID adjustment.
- **Flight comparisons.** Recording times, controller details and the setup saved in the tuning notebook help decide whether a previous change is worth testing again. Conflicting propeller, battery or payload entries block the trial.

For flights saved in an earlier beta, choose **Flight actions → Refresh measurements…** and select the original Blackbox log if prompted. This reruns the voltage and motor checks.

SkyVitals never writes settings to your flight controller.

### Find a flight and compare recordings

- **Flight library.** Choose **All flights** to filter by recording type, recording limits, pins or rate marks. **Verified chirps** includes mixed flights. Choose **Chirp + sticks** for mixed flights only. A filename cannot establish a chirp test.
- **Search.** Try your aircraft name and `Angle` to find a measured Angle interval. Search across filenames, notes and pins. Your search stays in place when you return from Overview.
- **Chirp history.** When test numbers or flight times do not establish a clear sequence, use **Compare**. Select the older flight first. The order in which you imported files can differ from flight order.
- **Vibration at matching loads.** SkyVitals checks older flights too. If the usual throttle band has fewer than five pairs, a separate band can show where the flights overlap. That comparison alone cannot establish an improvement.
- **Motor pole count.** Ask Thyra about a flagged peak below 100 Hz. Where an alternative magnet count fits better, she shows both predictions alongside the measured peak. Confirm the count on the motor before changing settings.

### Reading a flight

- **Find a graph.** Search for `filterdelay`, `stepresponse` or the name on the graph. Select **Stick response** or **Rate tracking** in Overview to open the corresponding view.
- **Ask Thyra.** Choose **Explain this** in Filters for the selected graph, axis and interval. Ask “Why no sharp stops?” to see which stops qualified in your flight mode.
- **Next step.** Overview, PID response, Thyra and exports use the same chirp plan. Let flight history load before reviewing the suggested change and what to check next.
- **Motor peaks below 100 Hz.** Choose **Refresh measurements…** on saved logs to recheck for peaks masked by another tone. Confirm the pole count if prompted. A frequency match cannot prove a motor fault. Vibration comparisons can now retain more matched windows with the same throttle and motor speed limits.

- **Graph shortcuts.** Click **Filters** in the left sidebar, then **Step response & delay** for the fitted curve or **Filter delay** for the estimated delay by axis. The selected view is highlighted in gold and follows changes on the page. Click the category again to close its list.
- **Angle mode.** Choose **PID response → PID gains and output** or ask Thyra “Show my PIDs”. On eligible ordinary Angle flights, Overview shows recorded gains and estimated peaks relative to the target rotation rate. These percentages don’t measure tilt. **Braking untested** means no sharp stop qualified.
- **Rate tracking.** The counts show how often the gyro followed a slowdown in the requested rotation rate. In Angle mode, self-leveling shapes that request. Ask Thyra “Can you read my PIDs in Angle mode?” for the details.
- **Filters.** Estimated gyro delay is shown separately for each supported axis. The percentages compare raw and filtered gyro RMS on each available axis in the same 100–400 Hz interval. An upward arrow means vibration increased. A large reduction can coexist with a peak outside that range. Ask Thyra “How much vibration did my filters remove?” to see both measurements.
- **Marked stops.** Choose a timestamp to open that axis in Stick response. The measured stop percentage compares the sustained rate error beyond the target with the peak command just before release. Check whether the same behaviour repeats in the same mode and throttle range before changing gains.
- **Chirp tests.** Sweep overshoot is a fitted estimate. Ordinary tracking excludes detected sweeps and their recovery. A flight with both types of input keeps the two assessments separate.
- **Battery voltage.** The lowest logged sample is included even if it falls outside the displayed throttle bursts. Select the pack size in Overview to see the average per cell. When a large drop appears under load, check the pack, connectors and voltage calibration before tuning. An average can hide a weak cell.
- **Camera check.** For flights saved before R54, choose **Refresh measurements** on both original logs. Ask Thyra “Compare vibration at matching throttle and RPM” to compare compatible flights. Compare the typical vibration at steady throttle with the strongest raw gyro window. Choose its timestamp and check your original footage for shake. The gyro measures motion at the flight controller.
- **Zero-throttle dives.** Open **Dive review** for motor commands and yaw corrections. Ground speed alone cannot tell you how fast you descended.
- **Low-frequency vibration.** The initial zero-throttle period is separated from peaks under load when timing and throttle are clear. When a peak follows motor speed below 100 Hz, its reduction is measured within ±5 Hz of the moving peak. Choose the timestamp to inspect the gyro and motor commands. A speed match alone cannot prove a motor fault. Confirm the magnet count before changing the pole setting.

### Flight graphs

| Button | What to look for |
| --- | --- |
| **Step response** · default | The fitted response to a sudden command. The dashed target is 1.0 (100%). A peak of 1.10 in the first 150 ms means 10% fitted overshoot. |
| **Stick response** | The recorded command and gyro rate in °/s. Move through the numbered stops and choose **Inspect this stop** to see the original samples. |
| **Flight timeline** | The whole recording in seconds. Pick a moment to inspect in Events. |

![Stick response showing roll command, gyro rate, overshoot and timeline](flight.png)

In this earlier **Stick response** example, stop 3 shows **15.7 °/s** of roll overshoot. Compare other stops before treating it as a pattern. A fitted curve can be available even when no individual stops qualify. Its peak alone cannot confirm a bounce. Choose **Bandwidth & delay** for a closer look at the fit in **Filters**.

## Check the filters

Open **Filters → Gyro spectrum → Before & after**. Follow the dashed amber line before filtering and the solid teal line after filtering. Select a frequency to inspect it. Use the same axis and time interval for both signals.

![Gyro spectrum with raw and filtered traces and a remaining peak above 400 Hz](filters.png)

### How can a peak remain after a large reduction?

In this example the roll gyro went from **16.793 to 1.024 °/s RMS** in the **100–400 Hz** band. That is **+24.30 dB of attenuation**. The remaining peak at **434.8–455.3 Hz** sits outside that band. Both observations can be true.

The band measurement summarizes many frequencies. A point on the spectrum describes one frequency. Look at residual peaks and estimated delay separately. If the log lacks matching raw and filtered data, the amount removed is unknown.

## Ask Thyra

<img align="right" src="thyra.png" alt="Thyra answering a roll filter question and following up on pitch in the same recording" width="302">

With a flight open, click the gold **Ask Thyra** button beside Export or press **⌘K**. From the flight library, the same button opens the offline guide.

**Offline Blackbox help** · Choose **Workshop → Blackbox** in the guide or ask “Is motor output the same as RPM?” Follow up with “Give an example.” All eight topics include answers, examples and source references in English and Norwegian.

**Dive review** · Ask “Why does my quad float when I cut throttle?” Then try “What triggers Air Mode?” or “What else can I check?” Open **Overview → Dive review** to see the recorded throttle command, motor limits and any supported mixer comparison. The comparison estimates motor commands with the recorded corrections held fixed. It cannot predict actual descent or thrust.

**Checking a tuning warning** · Ask “What needs attention?” and then “How do I fix it?” In **Overview**, click **Tune** to see which stops were comparable. When Thyra flags repeated overshoot, select a timestamp to open that exact stop in **Stick response**.

**Filters and Tune** have [separate ratings](#when-to-stop-tuning). A motor cutoff can be intentional. Review the event before judging the settings.

**“Explain the step response for this flight.”**

Try this in **Overview → Flight graphs → Step response**, then ask **“Is this OK?”** or **“Do I need to change anything?”** Check which axis Thyra used and whether the log contains recorded stops to compare with the fitted curve.

**“Are my filters doing their job?”**

Look for the frequency band, the before and after values, and any limitations. Expand **What I used** to check the evidence.

**“What about pitch?”**

Thyra keeps the topic and changes the axis. In this recording, pitch shows **+20.07 dB** attenuation and an estimated **1.50 ms** of gyro delay.

**“?”**

Ask for a simpler version of the previous answer. You can also ask for an example. If Thyra misunderstands, name the signal or point to the graph.

**“No log”**

Discuss a symptom without using flight measurements. Say **“Use this log”** to return to the selected recording.

The app calculates the measurements. Thyra Pro helps interpret English questions. Its suggestions can be wrong. Check the original trace before relying on an answer.

<br clear="all">

## Rate a reply

Use **👍 Helpful** or **👎 Needs improvement** under a Local AI answer. The first time, choose how to handle ratings. You can change your choice under **Feedback** at any time.

- **Keep on this Mac** stores your rating locally. No report is sent.
- **Share rated replies** sends each new rating to Airglow’s private beta inbox on Lovable Cloud. No GitHub account is needed. Reports include the app version, topic, axis and a random ID for that rating. For supported measurement answers and questions Thyra missed, the report can include up to 500 characters of the question and 1,500 of the answer.
- **Change a vote** by choosing the other thumb. Select the same thumb again to remove it locally. Turning off sharing clears pending reports. Neither action recalls reports already received.

SkyVitals screens text and withholds both excerpts if it detects sensitive information. Keep personal details out of rated messages because screening can miss them. Flight files, GPS channels, pilot notes, recaps and CLI dumps are excluded. Unrated Local AI conversations stay on your Mac. Sending a request to Astra is a separate choice.

Pending reports retry when SkyVitals is running and expire after seven days. Reports older than 30 days are removed from the inbox nightly. A rating helps us check a response. It does not train Thyra automatically.

## Updates

**SkyVitals checks once each time SkyVitals starts.** Switching windows, waking your Mac or reconnecting to the internet won’t trigger a check. If you start offline, keep working and choose **Check for Updates…** when you’re online, or wait for the next launch.

**Seeing “Another update is already in progress”?** R56 fixes an updater lock issue, but your current version handles this upgrade. If the alert persists after the update has stopped, quit SkyVitals and follow the manual instructions below.

**Manual installation or upgrading from R26 or earlier?** Quit SkyVitals, expand the trusted app ZIP and replace **SkyVitals Flight Studio.app** in a writable local **Applications** folder. From R27 onward, SkyVitals can install signed updates from GitHub Releases after you approve them. Your saved flights and verified Thyra Pro model stay on your Mac.

1. When the banner shows a new version and file size, finish any imports, model setup or edits. Choose **Install and Restart** to approve the update, or **Later** to dismiss the banner until the next launch or manual check.
2. SkyVitals downloads and verifies the update. You can choose **Cancel** while it downloads or prepares the restart. If work is still open, finish it and try again.
3. SkyVitals quits, replaces the app in place and reopens it. Allow 550 MB of free space on the app’s disk. If SkyVitals cannot write to the installation folder, choose **Save ZIP…** when offered and replace the app manually.

**If the restart fails**, SkyVitals tries to restore the previous app. If the new app is still running and startup cannot be confirmed, SkyVitals keeps both copies. Quit SkyVitals before restoring the previous app shown in Finder. Recovery covers the app only. Keep a separate backup of your flight library.

**Check for Updates at Launch** is on by default in the app menu. A previous opt-out is preserved. Turning the option back on takes effect at the next launch. You can always choose **Check for Updates…** manually. GitHub receives standard network request information. SkyVitals sends no logs, conversations or feedback with update checks.

## The Legend of Thyra

<img align="right" src="thyra-workshop.jpg" alt="Thyra holding a quad in the Air Glow workshop overlooking the mountains of Northern Norway" width="250">

### How a skiing catastrophe made Northern Norway’s FPV queen

Thyra didn’t plan on being an FPV drone expert. Growing up in Tromsø and the jagged peaks of the Lyngen Alps, she was on track to be a professional freeride skier. She was fast, fearless and possessed an innate lack of self-preservation. Then a spectacular wipeout involving an icy cornice, a frozen snowdrift and a very startled reindeer left her with a shattered knee and six months in a remote cabin above the Arctic Circle.

Cooped up in the dark of the polar night with her leg in a massive brace, Thyra was practically climbing the cabin walls. Her older brother tossed her a pair of boxy FPV goggles and a tiny, hand-soldered micro-drone.

> “Here,” he said. “You can still chase alpine lines at 100 km/h, but you won’t break the other leg.”

<br clear="all">

<details>
<summary><strong>Read on, from a four-second flight to a rescue in Lofoten</strong></summary>

Her first flight lasted four seconds before she accidentally embedded the quad in her grandmother’s hand-knit wool tapestry. But the moment she saw the snowy wilderness through that low-latency camera, she was obsessed.

By the time the midnight sun arrived, Thyra had turned the cabin’s fish-gutting shed into an electronics lab, teaching herself electrical engineering, Betaflight tuning and radio telemetry among spare carbon fibre, soldering irons and jars of pickled herring.

Her breakthrough came during a brutal winter storm outside Henningsvær in Lofoten. A visiting documentary crew was filming an Arctic surfing expedition when their heavy cinema drone suffered an ESC failure. It plunged onto an icy, inaccessible sea stack surrounded by churning, freezing surf.

As the director panicked over losing $30,000 of irreplaceable footage, Thyra walked out into the 40-knot Arctic winds. She’d been testing a custom winterised build with waterproofed electronics nearby. She fashioned a retrieval hook from heavy copper wire and paracord and attached it to her 5-inch rig. She dove through freezing spray, fought the coastal updrafts, hooked the camera strap on her second pass and hauled the payload back to the rocks.

The director hired her on the spot. Word spread across the extreme sports world. If you need to chase BASE jumpers off the sheer walls of Segla on Senja, track orcas through sub-zero fjords or fly a quad at 140 km/h through the northern lights, you call Thyra.

Today she runs **Air Glow** from a converted boathouse workshop on the shores of Northern Norway, right beneath the peaks. She spends her days soldering high-voltage racing builds, engineering cold-weather battery heaters and test-flying prototype rigs right out of the workshop window over the icy waters.

Mounted above her workbench is her broken ski. She’s written a reminder on it in permanent marker.

> *“Flying is much easier on the knees (and the reindeer).”*

</details>

*Thyra is a fictional character with AI-generated portraits. Her adventures are storytelling. SkyVitals bases its flight assessments on the measurements in your recording.*

## Support SkyVitals

**SkyVitals is free.** Local analysis and chat require no membership. Optional Astra requests use your ChatGPT plan. Look for the coral heart and gold cup at the top right. Both links open in your browser without sending flight or chat data.

- [Airglow FPV on Patreon](https://www.patreon.com/Airglow_north) · Follow the project for GoPro LUTs, before-and-after comparisons from real flights, DaVinci Resolve guides and Blackbox breakdowns.
- [Buy us a coffee](https://buymeacoffee.com/airglow) · Make a one-time contribution toward development and testing.

## Report a problem

[Open an issue](https://github.com/Nordix1/SkyVitals-Updates/issues/new) with your app version, macOS version, the view and axis you selected, what you expected and what happened. For a Local AI problem, you can use the thumbs under the answer to report it privately.

**Issues are public.** Remove names, aircraft identifiers, serial numbers, coordinates, home locations and personal file paths. Avoid posting raw flight logs. A cropped screenshot or a short reproduction is often enough.

## Pilot responsibility

SkyVitals is an experimental, post-flight analysis tool provided as is. Results may be incomplete or wrong. The pilot remains responsible for configuration changes, independent checks, compliance with applicable rules and the decision to fly. Never treat an AI response as flight clearance.

To the extent permitted by applicable law, Airglow and the developers accept no liability for flyaways, crashes, loss of control, injury, damage to property or equipment, lost data or other losses arising from use of the software or reliance on its output. Nothing in this notice limits rights or obligations that cannot legally be excluded.

---

**Airglow · SkyVitals Flight Studio**  ·  [Back to top](#skyvitals-flight-studio)
