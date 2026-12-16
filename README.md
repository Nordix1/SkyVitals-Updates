![Air Glow · SkyVitals Flight Studio for macOS. Example roll gyro measurement before and after filtering.](skyvitals.png)

# SkyVitals Flight Studio

**What happened when you let go of the stick?** Open a Betaflight Blackbox log on your Mac, find the exact moment, then compare the pilot command with the gyro response. Ask Thyra about the same flight in plain English.

[First launch](#first-launch) · [Read a flight](#read-a-flight) · [Check the filters](#check-the-filters) · [Ask Thyra](#ask-thyra) · [Rate a reply](#rate-a-reply) · [Updates](#updates) · [Report a problem](#report-a-problem)

> [!WARNING]
> **Experimental software under active development.** SkyVitals and Thyra can make mistakes, miss faults or misinterpret a log. A graph or an answer cannot establish that an aircraft is safe to fly. You are responsible for your aircraft, settings and flight decisions. Read the [pilot responsibility notice](#pilot-responsibility) before use.

![Overview showing the roll command, measured gyro response, overshoot marker and flight timeline](flight.png)

*An anonymized practice flight. At 00:15.445, the roll gyro kept moving after the command returned to zero. Select the image to inspect the full-size graph.*

## First launch

This page previews **R27 Beta (0.71.0, build 101)**. No public app build is available yet. Future builds will appear under [Releases](https://github.com/Nordix1/SkyVitals-Updates/releases). The green **Code** button downloads this guide and its images.

| What you need | What to expect |
| --- | --- |
| Mac | Apple silicon with macOS 26 or later. We recommend 24 GB of unified memory for Thyra Pro. |
| Internet | A new installation downloads **5.68 GB** from Hugging Face on first launch. Choose a suitable connection before opening the app. |
| Storage | Allow at least 6.2 GB free for the model and setup, plus room for your logs. |

1. Expand the SkyVitals app ZIP. Move **SkyVitals Flight Studio** to **Applications** and open it.
2. Watch the setup banner. SkyVitals looks for a compatible local copy of Thyra Pro first. If needed, it downloads the model automatically, then checks its size, format and SHA-256 fingerprint.
3. Wait for **Thyra Pro is ready**. Flight analysis and Thyra Offline are available during setup. Once verified, the model runs locally and stays on your Mac across app updates.

**Interrupted setup?** Choose **Retry** on the banner or **Retry setup** in **Local models**. A fully downloaded file can be verified again. An incomplete download may need to start over. A saved offline-only preference is respected.

R27 development builds are locally signed and have no Apple notarization. macOS may block them. If you cannot verify a build's origin, leave it closed.

## Read a flight

1. Press **⌘O** or choose **Open log** and select a Blackbox recording. If the file contains multiple flights, check the flight number before reading the graphs.
2. Start with **Log checks**. Look for missing channels or timing gaps. Choose **Refresh measurements** if an older report asks for it. Keep the original log available.
3. In **Overview**, select **Roll**, **Pitch** or **Yaw**. The dashed line shows the requested rate. The solid line shows the measured rate.
4. Move through the numbered stops and choose **Inspect this stop**. In the example above, stop 3 shows **15.7 °/s** of roll overshoot. Compare the other stops before treating it as a pattern.

## Check the filters

Open **Filters → Gyro spectrum → Before & after**. Follow the dashed amber line before filtering and the solid teal line after filtering. Select a frequency to inspect it. Use the same axis and time interval for both signals.

![Gyro spectrum with raw and filtered traces and a remaining peak above 400 Hz](filters.png)

### How can a peak remain after a large reduction?

In this example the roll gyro went from **16.793 to 1.024 °/s RMS** in the **100–400 Hz** band. That is **+24.30 dB of attenuation**. The remaining peak at **434.8–455.3 Hz** sits outside that band. Both observations can be true.

The band measurement summarizes many frequencies. A point on the spectrum describes one frequency. Look at residual peaks and estimated delay separately. If the log lacks matching raw and filtered data, the amount removed is unknown.

## Ask Thyra

<img align="right" src="thyra.png" alt="Thyra answering a roll filter question and following up on pitch in the same recording" width="302">

Open **Ask Thyra** with a flight selected. Start with the question you actually have, then follow up.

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

Use **👍 Helpful** or **👎 Needs improvement** under Thyra’s answer. The first time, choose how to handle ratings. You can change your choice under **Feedback** at any time.

- **Keep on this Mac** stores your rating locally. No report is sent.
- **Share rated replies** sends each new rating to Airglow’s private beta inbox on Lovable Cloud. No GitHub account is needed. Reports include the app version, topic, axis and a random ID for that rating. For supported measurement answers and questions Thyra missed, the report can include up to 500 characters of the question and 1,500 of the answer.
- **Change a vote** by choosing the other thumb. Select the same thumb again to remove it locally. Turning off sharing clears pending reports. Neither action recalls reports already received.

SkyVitals screens text and withholds both excerpts if it detects sensitive information. Keep personal details out of rated messages because screening can miss them. Flight files, GPS channels, pilot notes, recaps and CLI dumps are excluded. Unrated conversations stay on your Mac.

Pending reports retry when SkyVitals is running and expire after seven days. Reports older than 30 days are removed from the inbox nightly. A rating helps us check a response. It does not train Thyra automatically.

## Updates

**Moving from R26 to R27 takes one last manual install.** R26 can download a published update, but only R27 and later can install the next one. With a trusted copy of **SkyVitals-R27-Lite.zip**, quit R26, expand the ZIP and replace **SkyVitals Flight Studio.app** in a writable local **Applications** folder. Open R27 there. Your saved flights and verified Thyra Pro model stay on your Mac.

**After that, you can update inside SkyVitals.** The beta checks GitHub Releases for signed beta and stable updates on launch and every 24 hours. A recent check carries over when you restart. If you lose your connection, SkyVitals retries quietly. You can keep working offline.

1. When the banner shows a new version and file size, finish any imports, model setup or edits. Choose **Install and Restart** to approve the update, or **Later** for a reminder on the next daily check.
2. SkyVitals downloads and verifies the update. You can choose **Cancel** while it downloads or prepares the restart. If work is still open, finish it and try again.
3. SkyVitals quits, replaces the app in place and reopens it. Allow 550 MB of free space on the app’s disk. If SkyVitals cannot write to the installation folder, choose **Save ZIP…** when offered and replace the app manually.

**If the restart fails**, SkyVitals tries to restore the previous app. If the new app is still running and startup cannot be confirmed, SkyVitals keeps both copies. Quit SkyVitals before restoring the previous app shown in Finder. Recovery covers the app only. Keep a separate backup of your flight library.

In the app menu, **Check for Updates…** works at any time. **Automatically Check for Updates** is on by default and remembers a previous opt-out. Checks request public release information without attaching your logs, conversations or feedback. GitHub receives standard network request information.

## Report a problem

[Open an issue](https://github.com/Nordix1/SkyVitals-Updates/issues/new) with your app version, macOS version, the view and axis you selected, what you expected and what happened. For a chat problem, use the thumbs under the answer so you can report it privately.

**Issues are public.** Remove names, aircraft identifiers, serial numbers, coordinates, home locations and personal file paths. Avoid posting raw flight logs. A cropped screenshot or a short reproduction is often enough.

## Pilot responsibility

SkyVitals is an experimental, post-flight analysis tool provided as is. Results may be incomplete or wrong. The pilot remains responsible for configuration changes, independent checks, compliance with applicable rules and the decision to fly. Never treat an AI response as flight clearance.

To the extent permitted by applicable law, Airglow and the developers accept no liability for flyaways, crashes, loss of control, injury, damage to property or equipment, lost data or other losses arising from use of the software or reliance on its output. Nothing in this notice limits rights or obligations that cannot legally be excluded.

---

**Airglow · SkyVitals Flight Studio**  ·  [Back to top](#skyvitals-flight-studio)
