Build a complete React application called **Future Regret Simulator**.

## Tech Stack

* React 19
* React Router
* Tailwind CSS
* Local Storage only
* No backend
* No authentication
* No external APIs

## Project Structure

src/

components/
├── FutureCard.jsx
├── DecisionForm.jsx
├── Timeline.jsx
├── ReflectionForm.jsx

pages/
├── Home.jsx
├── Simulator.jsx
├── History.jsx

utils/
├── futureGenerator.js
├── storage.js

App.jsx

---

## Application Concept

The app helps users explore possible future outcomes of important decisions.

A user enters a decision such as:

"Should I quit my job and start freelancing?"

The system generates four future paths:

1. Success Path
2. Failure Path
3. Regret Path
4. Unexpected Path

The user then reflects on which future feels most realistic, most desirable, and most frightening.

All simulations must be saved in Local Storage.

---

## Routing

Create the following routes:

/ → Home Page

/simulator → Create New Simulation

/history → View Previous Simulations

---

## Home Page

Display:

Title:
Future Regret Simulator

Subtitle:
Explore possible futures before making major decisions.

Buttons:

Start Simulation

View History

Use modern dark UI.

---

## DecisionForm Component

Fields:

Decision Title

Decision Description

Time Horizon

Options:

1 Year

5 Years

10 Years

Risk Tolerance Slider (1–10)

Confidence Slider (1–10)

Resources Slider (1–10)

Submit Button

When submitted:

Generate future scenarios

Save simulation

Navigate to results

---

## Future Generator Utility

Create futureGenerator.js

Generate four future stories.

Function:

generateFutures(decisionData)

Return:

{
success: {},
failure: {},
regret: {},
unexpected: {}
}

Each future should contain:

{
title: "",
story: "",
emotion: "",
score: 0
}

Generation should use dynamic templates based on:

riskTolerance

confidence

resources

Example:

High confidence + high resources:

Success story becomes stronger.

Low resources:

Failure story becomes harsher.

Create at least 15 templates for each future type.

Randomize outputs.

---

## FutureCard Component

Props:

future

type

Display:

Icon

Future Title

Emotion

Story

Outcome Score

Color Coding:

Success → Green

Failure → Red

Regret → Orange

Unexpected → Purple

Add hover animation.

---

## Timeline Component

Visualize:

Decision
|
├─ Success
├─ Failure
├─ Regret
└─ Unexpected

Use CSS only.

No libraries.

Each branch should be clickable.

When clicked:

Scroll to matching FutureCard.

---

## ReflectionForm Component

Questions:

Which future scares you most?

Which future feels most realistic?

Which future would you choose?

Optional Notes

Save answers.

Update Local Storage.

---

## Simulator Page

Workflow:

Show DecisionForm

After submit:

Display Timeline

Display four FutureCards

Display ReflectionForm

Show button:

Save Simulation

Show button:

Start New Simulation

---

## History Page

Load all simulations from Local Storage.

Display cards showing:

Decision Title

Created Date

Time Horizon

Risk Level

Confidence Level

Buttons:

View

Delete

Delete All

Clicking View opens full simulation details.

---

## Storage Utility

Create storage.js

Functions:

saveSimulation()

getSimulations()

deleteSimulation()

deleteAllSimulations()

updateReflection()

Use Local Storage key:

future-regret-simulator

Handle corrupted Local Storage gracefully.

---

## Data Model

{
id: string,
createdAt: string,
decision: {
title: "",
description: "",
horizon: 5,
riskTolerance: 5,
confidence: 5,
resources: 5
},
futures: {
success: {},
failure: {},
regret: {},
unexpected: {}
},
reflection: {
scariest: "",
realistic: "",
chosen: "",
notes: ""
}
}

---

## Design Requirements

Theme:

Dark futuristic

Colors:

Background:
#0B1020

Cards:
#141A2F

Accent:
#7C3AED

Success:
#22C55E

Failure:
#EF4444

Regret:
#F59E0B

Unexpected:
#8B5CF6

Use glassmorphism.

Use smooth animations.

Fully responsive.

Mobile-first.

---

## Extra Features

Generate a "Letter From Your Future Self"

After futures are generated:

Create a dynamic message:

"Dear Present Me..."

The content should depend on the user's chosen future.

Display inside a styled card.

---

## Code Requirements

Use functional components.

Use hooks only.

Keep components reusable.

Add comments.

Use clean folder structure.

Use modern React patterns.

Avoid unnecessary complexity.

Generate all files with complete working code.
