# Arduino Classroom Lab

[Open Circuit Lab](https://shivatandav64.github.io/arduino-classroom-lab/) or download this repository, extract it and open index.html in a modern browser. No server or installation is needed to run the lessons.

* [Lighthouse signals](https://shivatandav64.github.io/arduino-classroom-lab/#beacon) for Grades 1–2. One amber LED on D13. Our three rhythms are invented classroom signals.
* [Soil moisture sensor](https://shivatandav64.github.io/arduino-classroom-lab/#soil) for Grades 3–5. Red on D8 outside 35–65 and green on D9 inside that range. Calibrate your own analog module before class.
* [Teacher guide](Teacher.pdf) with parts, scripts, timing, calibration, answers and wiring. Each deck includes presenter notes. Beacon.pdf and Soil.pdf are the worksheets.

## Use the sketches

Open Beacon/Beacon.ino or Soil/Soil.ino in Arduino IDE, select Arduino Uno and its port, check the wiring with USB disconnected, then connect USB and upload. Use Serial Monitor at 9600 baud for soil. Follow the label order on your own 5 V module.

## Simulation

The site replays pin transitions and sampled serial output from the supplied sketches compiled for the Uno. This is a guided assembly with fixed connections. It does not model electrical faults or run edited code. Changes to a physical board do not update the website.

To regenerate model.js, install Arduino CLI with the arduino:avr core and Node.js. Run these commands in the repository root. The trace script checks the published timings and all 101 example scores, so update its expectations if you change the lessons.

```
npm install --no-save avr8js@0.21.1
arduino-cli compile --fqbn arduino:avr:uno --output-dir build/Beacon Beacon
arduino-cli compile --fqbn arduino:avr:uno --output-dir build/Soil Soil
node trace.cjs
```

GitHub Pages serves main at the repository root. Keep all folders together. Barlow fonts and AVR8js notices are in assets. The lesson illustrations were generated for this project. Reference links appear in the teacher guide and slide notes.
