# SkyVitals pilot guide

[← Back to SkyVitals](README.md) · [Demo flights](#try-the-demo-flights) · [Follow-ups](#continue-a-conversation) · [Motor check](#check-for-esc-desync) · [When to stop tuning](#when-to-stop-tuning) · [Compare flights](#compare-flights) · [Thyra setup](#local-ai-or-chatgpt-astra) · [Feedback](#rate-a-reply) · [Updates](#updates)

## Try the demo flights

[Download the freestyle and chirp examples as a ZIP](https://nordix1.github.io/SkyVitals-Updates/demo/SkyVitals-Demo-Flights.zip) or choose a file below. These are simulated Betaflight Blackbox recordings tested in R61. Unzip the bundle before opening a log with **⌘O**.

| Demo file | What to try |
| --- | --- |
| [Freestyle.bbl](https://nordix1.github.io/SkyVitals-Updates/demo/Freestyle.bbl) | Start in **Overview → Step response** and select **Roll**. Switch to **Stick response** to inspect the 26 stops. |
| [Chirp.bbl](https://nordix1.github.io/SkyVitals-Updates/demo/Chirp.bbl) | Open **PID response → Chirp assessment**. Find the pitch result across four sweeps. |
| [Chirp-Repeat.bbl](https://nordix1.github.io/SkyVitals-Updates/demo/Chirp-Repeat.bbl) | Open **Compare** with **Chirp.bbl** first and this repeat second. Check pitch overshoot and response time together. |

To follow the [30-second tour](https://nordix1.github.io/SkyVitals-Updates/#tour), open **Freestyle.bbl** and go to **Filters → Gyro spectrum → Before & after**. Press **⌘K** to ask Thyra **“How much filter delay do I have on roll?”** Follow up with **“What about pitch?”** Check both answers in **Filters → Filter delay**.

## Find a view

Choose a category in the left sidebar to see its views. Press **⌘/** for **Find a tool…** or **⌘F** to find a saved flight. For a recording saved in an earlier beta, choose **Flight actions → Refresh measurements…** and select the original log if prompted.

| Question | Where to look |
| --- | --- |
| What needs attention first? | **Overview** for the next step, then **Checks** for battery, motor and recording warnings |
| Did a motor lose speed unexpectedly? | **Overview → Motors** and [Thyra’s ESC desync check](#check-for-esc-desync) |
| Did the quad follow my inputs? | **PID response → Stick tracking** |
| What happened after I centred the stick? | **Overview → Stick response** |
| How does the fitted response look? | **Overview → Step response** or **Filters → Step response & delay** |
| Which PIDs did I fly? | **PID response → PID gains and output** |
| How did the chirp go? | **PID response → Chirp assessment** and **Frequency and phase** for verified sweeps |
| Did a vibration get through? | **Filters → Gyro spectrum → Before & after** |
| How much delay did filtering add? | **Filters → Filter delay** |
| Should I adjust RPM filter weights? | **Filters → Motor RPM events** |
| What would one weight change do? | **Filters → Motor RPM events → Weight preview** |
| What happened at a particular time? | **Overview → Flight timeline** and **Events** |

Use **Flight → Aircraft & notes…** to record your setup. Choose **Flight → Export report…** to save a report.

## Continue a conversation

### Read the axes of a chart

Tell Thyra **“I’m looking at the roll gyro spectrum.”** Then ask **“What does the horizontal axis show?”** The horizontal axis shows frequency in Hz. Height shows the signal level in dB. A peak identifies a frequency in the selected interval. Use a time trace or spectrogram to locate the vibration during the flight.

### Check the recording and the gains

Ask **“How many milliseconds apart are the recorded samples in this file?”** Compare the interval estimated from timestamps with the nominal logging interval. An average can hide gaps in the recording.

Ask **“What are the P gains on pitch, roll and yaw?”** Match each axis to its own setting in the recording header. The P trace shows the controller’s contribution over time. A changing trace alone cannot establish a gain change.

### Compare noise across two flights

With the first flight open, ask **“How many samples per second did the file actually save?”** Write down the observed rate, if available. Repeat that check on the second flight. A gap in a recording can make a long interval misleading.

Say **“One FFT came from a much lower sample rate.”** Then ask **“How do I compare the noise fairly?”** Compare the same axis and signal, with matching throttle, flight conditions and spectrum settings. Limit the comparison to frequencies both recordings can represent. For example, when comparing 250 Hz and 1,000 Hz recordings, stay below 125 Hz and within the limits of both displays. Comparing a wider band on only one flight can make it appear noisier.

### Follow up after a damaged propeller

If you report **“I snapped the end off one of the props on landing.”** and then ask **“Would a quick hover be okay?”**, keep the aircraft grounded. Disconnect the battery, replace the damaged propeller and inspect the hub, mount and motor before any powered test. A change of subject does not resolve damage.

### Correct a question without starting over

With a flight open, ask **“What was the D gain on roll in this flight?”** Then say **“Actually I wanted P on that same axis, could you read that instead?”** Look for **roll P** in the reply. The value should match the active recording’s header. If that setting is missing or unclear, verify it in the configuration for that flight.

Try **“I'm interested in a roll vibration at 70 Hz and its second harmonic.”** Follow with **“Could this recording show both of those?”** The two frequencies are 70 Hz and 140 Hz. A recording sampled at 250 Hz can represent the first frequency, but the second is above its 125 Hz limit. Being in range does not establish that a peak was present.

Keep the conversation on one flight. When you change recordings, identify the signal again. If a reply loses the thread, state the axis and the measurement together.

### Follow a frequency or correct the axis

Ask **“Is there a 300 Hz peak on yaw?”**, then **“Was it fixed by the filters?”** Open the suggested graph to inspect the same axis and band. A band average can miss a narrow peak. When the recording lacks comparable gyro signals, Thyra can explain what is missing. A spectrum for the whole interval cannot establish the time of an event on its own.

Try **“Sorry, pitch, not roll”** to correct a filter question. For manual inputs, ask **“Show the ordinary step response”**. For a chirp, ask **“How did filtering change tracking?”** Reimport older logs to calculate the new measurements. Repeated sweeps and ordinary stick releases are assessed separately.

### Pilot corrections and motor warnings

**Correct a motor number.** If you reported damage on the wrong motor, correct it in the same chat while the report is open. Thyra recognizes more Norwegian descriptions of motor incidents. Here’s how a correction works when the log shows an RPM drop on motor 3 at 3.25 seconds.

| What you say | What Thyra uses |
| --- | --- |
| “Motor 2 brant.” (Motor 2 burned.) | Your report of damage on motor 2. |
| “Jeg mente motor 1.” (I meant motor 1.) | Motor 1 for your report. The recorded drop remains on motor 3 at 3.25 seconds. |

The report stays open after a correction. If you saw smoke, describe it directly, for example **“Det kom røyk fra motor 2.”** A smoke report alone cannot establish the cause.

**When several motors report zero RPM together**, match each motor number to its mean command in the order shown. Check when the readings dropped, how long they stayed at zero and whether they returned.

The group warning requires at least two motors to report exactly zero for at least 50 ms while each receives at least 15% command. At least two other channels must still report speed. All channels must also have reported speed together for 30 ms within the preceding half second.

On a quad, three or four simultaneous zero readings leave too few channels for this check. Look at the individual traces and any separate motor cutoff. Zero readings alone cannot confirm a physical stop.

### Motor evidence and pilot reports

If you open a flight saved in an earlier version, use **Flight actions → Refresh measurements…** with the original log. Your pilot report stays with the recording.

- **“Did the RPM come back?”** Compare the time below the threshold with the longest continuous zero reading. If the log ends during a drop, the last sample is the end of the evidence.
- **“Did it desync?”** Thyra checks the command and the gyro before and during the drop. If the quad was already far from the requested rotation, that axis may not show whether the drop caused a new loss of control.

With **ChatGPT Astra** selected, follow a SkyVitals motor warning with **“what happend here”** in the same chat. Keep the flight and axis selected. Thyra checks the motor event on your Mac without sending that follow-up to ChatGPT.

An open report on another copy of the recording can also pause tuning. Review the report in the chat where you made it.

**Compare filter delay.** For a four-second interval at matched throttle, the first and second halves may give different results. If two usable estimates differ by at least 1 ms, check the two halves before drawing conclusions from the combined value.

### Following up on motor warnings

Open [the simulated pitch example](https://nordix1.github.io/SkyVitals-Updates/demo/RPM-Drop-Pitch.bbl), press **⌘K** and choose **Local AI**.

1. Ask **“What should I check first?”** Look for the drop in reported RPM on motor 3 at 3.25 seconds.
2. Type **“what happend here”** with the missing letter. Thyra can connect the question to that same drop. The summary and follow-up use the same event time.
3. Ask **“Did it desync?”** The pitch movement helps explain the warning, but the recording alone cannot confirm an ESC desync.

**If you found a burnt motor**, tell Thyra what you saw and which motor it was. She keeps your report separate from the recorded RPM. Even a burnt motor does not establish that desync caused the damage. [Review the motor check](#check-for-esc-desync).

### Following up with Thyra

Open a recording, press **⌘K** and choose **Local AI**. Try this example in English with no active motor warning.

| You say | Thyra’s follow-up |
| --- | --- |
| “No RPM in my log. Can I still tune the RPM filter?” | She explains why the RPM signal matters. |
| “I checked” | “Was RPM missing for one motor or for all of them?” |
| “Only motor 3 is missing” | She suggests comparing motor 3 with the other RPM channels. |
| “Sorry, I meant motor 2” | “Motor 2, got it. Is the RPM trace missing the whole time or just briefly?” |
| “Why?” | “If the trace was there before the gap, you know that channel was being recorded. If it’s blank from the start, check the field list first.” |
| “What next?” | “Look for the first valid RPM sample on motor 2. If there isn’t one, check whether Blackbox recorded that channel at all.” |

The motor number comes from your correction. A gap in the trace alone cannot establish whether that motor lost thrust. An active motor warning can take priority over this example.

For a flying question, try **“What is propwash?”** and then **“Can you give me an example?”** Replies come without external links or source lists.

### Keep track of a change of plans

Choose Thyra Pro on your Mac or ChatGPT Astra. Tell Thyra about a new quad, give it a nickname and change the name later. Talk about something else, then ask which name you chose.

Each mode can use up to twelve of its own recent exchanges in casual chat. Long messages and privacy or safety checks may shorten this history. Type **start over** for a new topic. Your notes and open warnings stay in place.

Give Thyra details as you remember them. For a wobble, try this sequence in Local AI.

| Your turn | What it adds |
| --- | --- |
| **“My drone shakes on throttle.”** | The symptom and when it happens |
| **“Slow rocking.”** | The type of motion you felt |
| **“Pitch.”** | The axis to inspect |
| **“Only at full throttle.”** | The part of the flight to check |

Your description gives Thyra a place to look. A log can only show what it captured. If the high-throttle section is missing, a quiet section elsewhere cannot settle the question. Use **Overview → Flight timeline** to find the manoeuvre and compare the pitch command, gyro and motor outputs.

Local AI and [ChatGPT Astra](#ask-astra-about-a-flight) use the same SkyVitals measurements for the selected recording. A short follow-up can refer to the current check. When you switch recordings, confirm the new flight and axis. Review what you send before using Astra.

## Ask about the selected recording

Press **⌘K** with a recording open. Try these questions offline.

| Ask Thyra | How to read the answer |
| --- | --- |
| “What is pack sag?” | Get an offline explanation of voltage sag, then ask **“How do I check?”** for a practical follow-up. |
| “How long did I fly?” | The time between the first and last decoded samples can include gaps and time on the ground. |
| “What is roll P?” | Check the gain recorded in the log header. Later changes may affect what the controller actually used. |
| “What are my RPM filter weights?” | The three settings correspond to the first, second and third harmonics. Use the [weight check](#check-rpm-filter-weights) to assess them under load. |
| “What temperature did motor 3 reach?” | RPM and motor commands cannot establish motor temperature. An ESC temperature reading belongs to the controller. |

## Step response and stick releases

These R61 views use the simulated **Freestyle.bbl** recording. Each answers a different question.

### How far does the fitted curve go past the target?

![Fitted roll step response reaching 104.8 percent of target with 617 windows and 26 qualifying stops.](images/r61/step-response.png)

The roll curve reaches **104.8% of target**. Subtract 100% to get **4.8% fitted overshoot**. The 617 windows support the fitted curve. They don’t represent 617 separate stick releases. The overall tune can still have insufficient evidence.

### What happened when the pilot let go?

![Roll stick response showing the fourth of 26 qualifying stops, with the command and gyro plotted together.](images/r61/stick-response.png)

This is **stop 4 of 26**. None of the 26 roll stops was flagged. Select **Inspect this stop** to check the original samples. Look for the same behaviour in both directions at similar throttle before drawing a conclusion.

**Angle mode** uses self-levelling to shape the requested rotation rate. You can read recorded gains and assess tracking during smooth turns. **Braking untested** means no sharp release qualified. The percentages describe the response relative to the requested rate. They are independent of the quad’s tilt angle.

## Chirp tests

Open the original Blackbox file. For an older saved flight, refresh the measurements from that file. In **PID response → Chirp assessment**, check **Test quality by axis** before interpreting the overshoot.

Press **⌘K** and ask **“How good was my chirp test?”** Then ask **“What about yaw?”** to focus on one axis. Follow with **“Why?”** for the evidence or **“What next?”** for the next check. If Thyra flags a more urgent problem, resolve it before tuning.

| What you see | What to check next |
| --- | --- |
| Consistent sweeps | Keep that test amplitude. Check response strength and overshoot at the same load. |
| A motor command reached a limit | Check where the command touched its lower or upper bound. Repeated sweeps can agree even when the response is constrained. A limit alone cannot identify a faulty motor. |
| Incomplete recovery | Check the 200 ms after the sweep. Allow time for the quad to settle before the next input. |
| A gap in the frequency response | Check the input and gyro near the missing frequency. A gap alone gives no reason to increase amplitude. |
| No verified series | Check the selected recording and the sweeps on that axis. A stored test setting alone cannot establish that the test ran. |

**What does coherence mean?** Ask Thyra **“What is chirp coherence?”** offline. Coherence shows how consistently input and output relate at a given frequency. A high reading at the retained frequencies can coexist with missing points or motor command limits.

### Try the pitch example

![Chirp results with pitch rated high and a request to check the active profile.](images/r61/chirp.png)

**Chirp.bbl** has **four usable sweeps per axis**. No motor command reaches a bound. Pitch overshoot is still **7.3%**. The useful next step here is to verify the active profile. A low overshoot can also occur when the quad barely reaches the requested rate, so check response strength too.

- **Ordinary flight** uses tracking and qualifying stick releases. Repeated copies of the same release count once.
- **Verified chirp** uses the measured sweeps. It can give a result without any sharp stick releases. **Recheck** means a motor command reached a limit.
- **Chirp + sticks** keeps the assessments separate. SkyVitals excludes detected sweeps and their recovery from ordinary tracking. A filename alone cannot establish a chirp test.

Ask **“What should I change?”** A supported trial names one control and gives the current and proposed values. If the recommendation changes sweep strength, keep gains unchanged and start a fresh comparison at that amplitude. Back up your Betaflight profile first. SkyVitals never writes to your flight controller.

## Check the filters

![Unfiltered and filtered roll gyro spectrum with the cursor near 170 Hz.](images/r61/spectrum.png)

In **Freestyle.bbl**, select **Roll** and **Before & after** with medium smoothing. At **169.922 Hz**, the unfiltered gyro spectrum reads **−14.47 dB** and the filtered spectrum reads **−35.59 dB**. SkyVitals reports **+21.13 dB of attenuation** at the cursor using the unrounded values. A different peak can remain elsewhere. The 100–400 Hz RMS percentage summarises a whole band and leaves out peaks below 100 Hz.

![Estimated gyro filter delay for roll, pitch and yaw, with separate D-term estimates.](images/r61/filter-delay.png)

The estimated gyro delay in this example is **2.00 ms on roll**, **1.88 ms on pitch** and **1.38 ms on yaw**. These estimates cover the gyro filter path only. A dash means no reliable value is available. Compare delay with the vibration that remains on the same axis.

**A peak below 100 Hz** can follow motor speed. Choose its timestamp to compare gyro traces with motor commands. When timing and throttle are clear, SkyVitals separates initial zero-throttle vibration from peaks under load. It measures reduction within ±5 Hz of a moving peak. A higher harmonic can also appear at a lower frequency because of the recording rate. Thyra holds the filter suggestion when the two explanations are hard to distinguish. Confirm the motor’s magnet count before changing the pole setting.

## Check for ESC desync

An ESC desync means the speed controller has lost track of the motor’s rotor timing. A Blackbox log can show signs of lost thrust, but it cannot establish the cause on its own.

1. Open the original **.bbl** or **.bfl** file. If the file contains several recordings, ask **“Did you check the whole file?”** Select the recording that contains the incident. For an older saved flight, use **Flight actions → Refresh measurements…**.
2. Ask **“Did I have an ESC desync?”** or name a motor and time, for example **“Did motor 3 lose sync at 3.25 s?”** Thyra checks the selected recording. Look for a large drop in reported RPM while the motor command stays high.
3. Compare the requested motion with the gyro at that instant. If the quad still follows the command, check the RPM signal first. A sudden deviation makes lost thrust more plausible. A loose prop, mechanical fault or bad connection can look similar.
4. If Thyra flags several drops, review each timestamp separately. A shock before one drop can change how you interpret that event. If several readings vanish together, check shared telemetry and power. A commanded stop has a different signature. A voltage dip alone cannot establish a power cut.

**Try it offline.** Download [A · RPM drop](https://nordix1.github.io/SkyVitals-Updates/demo/RPM-Drop.bbl) and [B · RPM drop with pitch movement](https://nordix1.github.io/SkyVitals-Updates/demo/RPM-Drop-Pitch.bbl). Open each in turn and ask the same desync question. These are separate 10-second simulations generated at 1 kHz. Both have an 80 ms drop in M3 at 3.25 s. Only B has the large pitch deviation. The samples demonstrate how the check works. Neither is a confirmed physical fault.

Missing eRPM data, gaps and brief dropouts can leave the result open. A clean result cannot rule out desync. If a motor cut out or the quad lost control, keep it grounded, disconnect power and remove the props before inspecting the drive system. Leave PID, filter and ESC settings unchanged until the cause is understood.

## Preview an RPM filter change

1. **Choose your priority.** In **Flight setup → Flying priority**, leave **Automatic** selected or choose **General flying**, **Racing**, **Freestyle**, **Long range**, **Cinematic** or **Heavy lift / X8**. Record the setup and payload. Enter **None** for a flight without a payload.
2. **Preview a single weight.** Open **Filters → Motor RPM events → Weight preview**. Pick the first, second or third harmonic and move its weight in steps of five. The preview estimates how that change affects noise and delay at the recorded motor speeds. It cannot predict motor temperature or how the quad will handle. SkyVitals leaves your flight controller unchanged.
3. **Check whether to try it.** Ask Thyra **“Check RPM weights”**. Resolve any motor or telemetry warnings first. If **Overview** offers a trial, note the original setting and adjust only the suggested weight in Betaflight.
4. **Check the result.** Import the next ordinary flight from the same controller and aircraft. Confirm that the setup and payload match and ask **“Did my RPM weight change help?”** SkyVitals uses flight timestamps to find the follow-up. An older recording, a chirp or a flight with a different load cannot settle the question.

**Normal flight or chirp?** Both get an RPM weight check. In a chirp log, the measured 100–400 Hz rows separate complete windows inside verified sweeps from flight outside the sweeps and recovery. Boundary windows are excluded from both rows. The weight preview uses the full usable recording. A chirp never completes an ordinary-flight trial.

**What does the result mean?** Thyra compares measured gyro, D-term, motor commands and delay at matched loads. It can suggest keeping or reverting a test, report that the weight was unchanged, or explain why the comparison is inconclusive. If RPM feedback drops out, check the hardware and telemetry first.

Thyra has 22 new reviewed lessons available offline. They help explain filter choices without a model download.

## Check RPM filter weights

Open **Filters → Motor RPM events** for the table. Choose **Check RPM weights** in the flight setup on **Overview**, or ask Thyra **“Are my RPM filter weights correct?”** For a flight you saved before R65, use **Flight actions → Refresh measurements…** with the original recording.

The three values in `rpm_filter_weights` control how strongly Betaflight targets vibration at one, two and three times the motor’s rotation frequency. Each value applies across the motors. For example, at **6,000 RPM** those frequencies are **100, 200 and 300 Hz**. If all three harmonics are enabled, a second weight of 50 sets the strength of the 200 Hz notch in this example. The **Set** column shows the recorded weights. **Mean** estimates how strongly the notches were applied at the recorded motor speeds, including fade. Use the before and after gyro readings to see how much vibration remained.

1. **Check motor feedback first.** If several motors report zero RPM together while still receiving power commands, pause tuning. Remove the propellers and check the drive system and ESC telemetry before flying again. A return to normal readings cannot tell you whether a motor stopped or the speed signal dropped out.
2. **Follow the peak.** Confirm the motor magnet count and compare the same axis before and after filtering as speed changes. A zero weight skips that harmonic. The number of enabled harmonics, minimum frequency and fade range can also limit filtering. The gyro comparison includes every active filter.
3. **Decide what to do next.** If Thyra suggests a trial, record the original values and change only the suggested weight. Stop and restore the prior setting if heat, vibration or tracking worsens. Compare the same harmonic at similar RPM and load, then check D-term noise and delay. If the evidence is incomplete, keep the settings and collect the missing measurements.

**Flying an X8?** When motor commands match the OCTOX8 mixer pattern, SkyVitals can compare logical pairs at similar average commands. Confirm which motors share a physical arm and which ESC drives each motor. An RPM difference alone cannot identify a faulty motor or tell you which propeller is on top.

## Check a flight against a CLI backup

1. Open the original Blackbox recording. Choose **Link CLI** in Overview and open a Betaflight `dump all` or `diff all` export from the same controller. A full dump gives you more settings to compare.
2. Check which backup matches the flight. Choose **Link A to flight**, or link B if that is the export you want to use. The reader checks controller identity, board and firmware. If a match cannot be established, you can still inspect the export separately.
3. Choose **Edit setup** to add the motor rating in KV, total battery cell count, controller and ESC details. A flight controller export cannot tell you the actual motor rating or AM32 timing.
4. Ask **Cross-check this flight**. Thyra shows which values match, which settings are missing and whether the logged rates match a different profile. An export can describe changes made after a recording.

**What should I log next time?** identifies missing battery evidence. **Check dynamic notch** separates the notch count from its lower frequency limit. **Simulate gyro 0.75 and D-term 0.90** compares a specific pair within available conditions. A preview cannot predict motor temperature or simulate a dynamic notch change.

The check runs locally. The notebook stores selected settings for this recording. **Manage CLI → Unlink CLI** removes that link. Earlier replies remain in chat history. No command is sent to your quad.

## Other checks before tuning

- **Voltage drops** — Check the pack, connectors and voltage calibration when voltage drops sharply under load. Select the cell count in Overview for the average per cell. An average can hide a weak cell.
- **Camera shake** — Compare steady throttle with the strongest raw gyro window. Use its timestamp to check the original footage. The flight controller gyro measures movement at its own mounting point, so it cannot establish what reached the camera.
- **Zero-throttle dives** — Open **Dive review** to inspect motor commands and yaw corrections. Ground speed alone cannot tell you how fast the quad descended.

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

## Compare flights

Select the older flight first in **Compare**. Check the timestamps, aircraft, propellers, pack and payload. Import order can be misleading. If you changed several settings at once, the comparison can show a difference without identifying which change caused it.

In **Compare → Summary**, use **Pilot report for B** to record the symptom, what you changed and how the second flight felt. Select **Save report**. Open flight B and ask Thyra **“Did my change help?”** Reports stay on this Mac. **Gone on B** means you didn’t notice the symptom on that flight. A later flight may tell a different story.

A report of heat, a motor drop, a worsening symptom or a problem that returned opens a safety review in B’s chat. Editing or clearing the report leaves that review open.

In the demo pair, estimated pitch overshoot drops from **7.3%** to **3.5%** while the time to reach 50% of target rises from **22.3 ms** to **23.2 ms**. The simulation increases pitch damping while keeping the same PID settings. This illustrates the trade-off between overshoot and response time. It cannot tell you which gain to change on another quad.

Ask **“What improved since the last flight?”** or **“Compare vibration at matching throttle and RPM.”** When the usual throttle band has fewer than five matched pairs, SkyVitals can show another band where the flights overlap. Treat that as a clue until you have comparable readings at the load you care about.

## Local AI or ChatGPT Astra?

Choose how Thyra answers on first launch. You can switch inside **Ask Thyra**. Both modes use the same flight measurements, calculated on your Mac. Astra receives guidance to use Thyra’s voice, explain what the log shows first and say when evidence is missing. Explanations can differ between modes.

| | Local AI | ChatGPT Astra |
| --- | --- | --- |
| Try asking | “Are my filters doing their job?” | “Why can a peak remain after filtering, and which traces should I compare?” |
| How it works | Uses the built-in tuning guide and your flight data. Thyra Pro can use up to twelve recent local exchanges for casual replies on your Mac. | GPT-6.3 Astra interprets selected evidence after you review and send a request. Requires internet access. |
| Setup | No account needed. Local Thyra Pro may download once. | Sign in with ChatGPT. No API key or Astra model download. Access and usage depend on your account and workspace. |

### Ask Astra about a flight

1. Choose **Use ChatGPT Astra** and sign in with ChatGPT in your browser. SkyVitals keeps your login in memory until you sign out or quit. Keychain access is optional. To reuse or save a login, choose **Use or save a login in Keychain**. Signing in sends no flight measurements.
2. Select a flight and axis. In **Ask Thyra**, choose an available reasoning level and type your question. Higher levels can take longer and use more of your ChatGPT allowance or credits.
3. Read the preview under **Review data**. Choose **Edit** to change your question or **Send to Astra** to approve this request. **Review · Conversation** sends your message and up to twelve eligible earlier Astra exchanges without flight data. A technical flight review can include up to three earlier eligible Astra exchanges, the selected axis, a summary of readings and checks across axes, and relevant guide notes. The app excludes the original Blackbox file and your private Local AI conversation. Keep personal details out of your question.
4. Compare **Measured facts** with the interpretation. SkyVitals reconstructs the cited values from your recording. Ask about pitch filter delay and Thyra can offer to open the matching graph when available. You choose whether to open it.

**Which answer should I trust?** SkyVitals calculates the filter and tune ratings locally. Those ratings control direct assessments, and the app substitutes its own assessment if it detects a conflicting recommendation. Astra cannot clear a protective warning or change your flight controller settings. An explanation can still be wrong. Check the selected flight, axis and graph before acting.

**If Astra is unavailable**, select **Local AI** in the same chat. Switching modes does not resend a question. For a symptom without a recording or an incident review, use Local AI. You can sign out from the Astra account controls.

### Set up Local AI

Choose **Use Local AI** to use the offline guide immediately. SkyVitals checks for a compatible local Thyra Pro model. If needed, it downloads **5.68 GB** from Hugging Face and verifies the file. Allow at least 6.2 GB of free storage plus room for logs. We recommend 24 GB of unified memory for Thyra Pro. If setup stops, use **Retry** or **Retry setup** in **Local models**. The app respects an existing offline-only preference.

For lessons without an open flight, choose **Ask Thyra → Workshop → FPV guide**. The explanations work offline.

**Teach Local** lets you save a short phrase that brings up a reviewed SkyVitals guide note. You can manage or forget it in **Thyra models**. Astra replies do not automatically train the local model.

## Rate a reply

Use **👍 Helpful** or **👎 Needs improvement** under a Local AI answer. The first time, choose how to handle ratings. You can change your choice under **Feedback** at any time.

- **Keep on this Mac** stores your rating locally. No report is sent.
- **Share rated replies** sends each new rating to Airglow’s private beta inbox on Lovable Cloud. No GitHub account is needed. Reports include the app version, topic, axis and a random ID for that rating. For supported measurement answers and questions Thyra missed, the report can include up to 500 characters of the question and 1,500 of the answer.
- **Change a vote** by choosing the other thumb. Select the same thumb again to remove it locally. Turning off sharing clears pending reports. Neither action recalls reports already received.

SkyVitals screens text and withholds both excerpts if it detects sensitive information. Keep personal details out of rated messages because screening can miss them. Flight files, GPS channels, pilot notes, recaps and CLI dumps are excluded. Unrated Local AI conversations stay on your Mac. Sending a request to Astra is a separate choice.

Pending reports retry when SkyVitals is running and expire after seven days. Reports older than 30 days are removed from the inbox nightly. A rating helps us check a response. It does not train Thyra automatically.

## Updates

In R27 or later, choose **Check for Updates…** while online. Checking at launch is optional. Back up your flight library before upgrading.

1. When the banner shows a new version and file size, finish any imports, model setup or edits. Choose **Install and Restart** to approve the update, or **Later** to dismiss the banner until the next launch or manual check.
2. SkyVitals downloads and verifies the update. You can choose **Cancel** while it downloads or prepares the restart. If work is still open, finish it and try again.
3. SkyVitals quits, replaces the app in place and reopens it. Allow 550 MB of free space on the app’s disk. If SkyVitals cannot write to the installation folder, choose **Save ZIP…** when offered and replace the app manually.

**If the restart fails**, SkyVitals tries to restore the previous app. If the new app is still running and startup cannot be confirmed, SkyVitals keeps both copies. Quit SkyVitals before restoring the previous app shown in Finder. Recovery covers the app only. Keep a separate backup of your flight library.

**Check for Updates at Launch** is on by default in the app menu. A previous opt-out is preserved. Turning the option back on takes effect at the next launch. You can always choose **Check for Updates…** manually. GitHub receives standard network request information. SkyVitals sends no logs, conversations or feedback with update checks.

**Manual installation** is also available if your updater is stuck or you use R26 or earlier. Wait for any running update to finish. Quit SkyVitals, [download the R90 ZIP](https://github.com/Nordix1/SkyVitals-Updates/releases/download/R90/SkyVitals-R90-Lite.zip), then unzip it and replace **SkyVitals Flight Studio.app** in a writable Applications folder. Your saved flights and verified local model stay on this Mac.

**Verify the download before opening it.** R90 Beta is version 0.134.0, build 167. The ZIP is 21,047,253 bytes. The app is ad hoc signed and has no Apple notarization. If you cannot verify its origin, leave it closed.

For a copy saved in Downloads, run `shasum -a 256 ~/Downloads/SkyVitals-R90-Lite.zip` in Terminal. The SHA-256 should match this value.

```text
9b5191d5fb42903b50837a0d7d2ca85b0784ef3fd00c69ecd7ca9bb1d0debe87
```

---

[Back to SkyVitals](README.md) · [Report a problem](README.md#report-a-problem) · [Pilot responsibility](README.md#pilot-responsibility)
