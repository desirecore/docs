---
title: Digital Avatar Interface
description: Learn about DesireCore's immersive interaction, digital avatar, speech configuration, and conversation status.
keywords: [digital avatar, Digital Human, 3D, flip view, immersive interaction, BackFace]
---

# Digital Avatar Interface

In DesireCore v10.0.228, you can enter **Immersive Interaction** from your current chat for a focused interface for text, voice, and content presentation. Editions with avatar support can display a 3D avatar; editions without an avatar can still provide the immersive interface. Displaying an avatar and being able to have a real conversation are separate capabilities.

## Flip View

The main interface uses a **card flip** design:

- **Front Face**: Your everyday chat and workspace interface
- **Back Face**: Immersive interaction for the current Agent and conversation

Flipping switches the interaction surface; it does not create a new conversation or grant additional tool permissions. Animation and theme depend on the current interface and settings.

## How to Enter the Digital Avatar Interface

Open the Agent and conversation you want to use. When the conversation supports immersive interaction and you have permission to operate it, use either entry:

1. **Chat Header Button**: Click the “Immersive Interaction” button on the right side of the header.
2. **More Menu**: In compact mode, choose “Immersive Interaction” from the “More” menu.

Once inside, use “Back” at the top to return to chat. If the entry is not visible, check the current conversation and which features are available.

## Interface Composition

The immersive interface presents the Agent, the current interaction state, and content and settings that can be opened as needed.

### 3D Avatar and Loading Status {#3d-core-orb}

The core orb described in earlier documentation is not a fixed element of the formal v10.0.228 release. Editions with avatar support use a 3D avatar presenter that reads the current Agent’s avatar configuration and may use a default avatar.

- If the avatar is loading or fails to load, check the actual displayed status; retry when “Retry” is available.
- Editions without a 3D avatar can display an immersive interaction interface without one.
- Avatar appearance, lip movements, and voice status are presentation signals; they do not prove model reasoning, tool execution, or task completion.

In v10.0.235, avatar loading can display an indeterminate “Loading model...” indicator rather than a measured download size or completion percentage. Do not repeatedly retry merely because the progress is not advancing; if a loading error actually appears, use the error details to retry or return to chat. Loading the avatar and preparing the microphone are separate processes.

### Status Panels

Select “Agent Info” at the top to view information about the current Agent. If a resource is loading or unavailable, check its actual status.

| Panel | Content | How to interpret it |
|------|------|------|
| **Persona** | Retrieved identity and personality traits | Persona information available to display |
| **Memory** | Retrieved memory summaries | Not proof that the model retrieved and used those memories in this turn |
| **Tools** | Effective tools and recorded activity status | Availability is not proof of a successful tool call |
| **Activity** | Conversation status, active tools, and recorded usage | Does not replace execution receipts or verification of actual deliverables |

### Agent States

The interface displays the current interaction phase using text labels rather than relying on fixed orb colors:

| State | Description | What to check |
|------|---------|------|
| **Waiting** (Idle) | The current voice interaction is idle | Does not mean every background task has finished |
| **Listening** | Voice input phase; microphone volume can be shown | Volume changes do not prove recognition success or request submission |
| **Thinking** | The current interaction request is being processed | Does not mean processing or delivery has finished |
| **Replying** | The current voice reply phase | Does not guarantee the entire reply has played |

In v10.0.233, when the microphone is active during immersive voice interaction, the status area can still show microphone input levels while the Agent is thinking or speaking (with reduced motion enabled, the microphone input indicator uses a static icon). You can try speaking to interrupt playback; the system checks whether the input is playback echo. Results depend on your device, surroundings, and voice input: not every utterance will interrupt playback, and not all echoes can be eliminated. A changing input level or quieter playback does not tell you that speech was recognized or uploaded, or that new microphone permissions were granted.

In immersive continuous listening in v10.0.235, the microphone shows “Starting mic” while checking speech configuration or waiting for the device or service to be ready. This does not mean capture has started. If you do not want to continue, select the microphone button to cancel this attempt. Speak once the microphone is in its actual capturing state. A partial recognition subtitle is not a sending receipt: only a final recognition result enters the send flow; check the current conversation to verify submission or delivery.

If you see “Speech recognition is unavailable. Turn the mic back on and repeat what you said.”, check the service and network, then select “Restart mic” on the microphone control. Wait for it to be ready before repeating what you want to submit. Restarting the microphone checks speech configuration and prepares capture again; it does not automatically resend the previous utterance. If you are unsure whether the earlier content was submitted, check the current chat first to avoid sending it twice. System sleep interruption also requires explicitly resuming listening.

Speech recognition failure and recovery notices appear beside the microphone control rather than replacing current conversation subtitles. While waiting for approval or another human gate, complete the pending confirmation if prompted. Clearing the gate alone does not guarantee that the microphone has restarted.

## Interaction Methods

In the Digital Avatar interface, you can:

- **Text Input**: Use “Enter instruction” at the bottom to expand the input. Press Enter to send or Esc to collapse and keep the draft.
- **Voice Interaction**: Enable the voice input and output you need in “Settings” and confirm recognition and synthesis services are available in “Speech Config”; grant microphone access when the system requests it. Check the microphone control for input or mute status. Waiting for approval or similar conditions can temporarily block voice input.
- **Real-time Subtitles**: When enabled, subtitles can display current recognized or reply text, subject to the actual recognition and generation results.
- **Settings Adjustment**: Use “Settings” to adjust voice, subtitles, and supported avatar parameters such as position and size. Wait for configuration to load and confirm the save result.

:::tip Performance Tip
A 3D avatar requires rendering support. Returning to chat changes the immersive interaction state, but some components may stay mounted. The end of a flip animation does not prove zero GPU usage. If an avatar fails, return to chat and continue with text.
:::

:::info Feature Scope
Immersive interaction, 3D avatar display, speech recognition, and voice playback depend separately on the edition, configuration, and runtime state. Enabling one does not guarantee the others are available or change the Agent’s tool permissions and approval scope.
:::
