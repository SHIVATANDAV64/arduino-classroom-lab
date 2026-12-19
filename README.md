# Circuit Lab

[Play in the browser](https://shivatandav64.github.io/arduino-classroom-lab/) or extract the downloaded repository and open index.html. The ready-to-use bundle runs offline. A WebGL 2 browser gives the full 3D experience. A 2D backdrop is used when WebGL is unavailable.

## Play

* [Lighthouse Bay](https://shivatandav64.github.io/arduino-classroom-lab/#beacon) • Grades 1–2. Tap the tower, tap the boat, drag the view or scrub the signal player. Watch the LED on D13 and the lighthouse blink together. The three weather messages are for a classroom game.
* [Sprout Garden](https://shivatandav64.github.io/arduino-classroom-lab/#soil) • Grades 3–5. Tap the watering can or move the moisture control. Read the LEDs and open Code for serial data. Scores from 35 through 65 select green on D9. The rest select red on D8.
* On a phone, tap Learn for guided challenges with Dot and Pip, Circuit for live LED readings, Build to wire the parts, Code for live output and Quiz to check understanding. Tap the explanation in Circuit to read or hear how it works. Voice playback depends on browser support.
* Use Build circuit to start with empty connections. Drag from the highlighted marker to its partner or tap each endpoint in order. Keyboard users can activate the numbered buttons. Click the circuit diagram to disconnect a part. Test the broken circuit and repair it.
* Teacher resources include worksheets, slides and a printable [lesson plan](Teacher.pdf). For a real Uno R3, disconnect USB before rewiring. Check the sensor voltage and calibrate dry and wet readings before class.

## Code and wiring

| Project | Arduino editor | Full connections table |
| --- | --- | --- |
| Lighthouse | [Beacon.ino](https://shivatandav64.github.io/arduino-classroom-lab/#beacon/code) | [Wiring](https://shivatandav64.github.io/arduino-classroom-lab/#beacon/wiring) |
| Soil sensor | [Soil.ino](https://shivatandav64.github.io/arduino-classroom-lab/#soil/code) | [Wiring](https://shivatandav64.github.io/arduino-classroom-lab/#soil/wiring) |

Tap Code to open the CodeMirror editor. Drafts are local to the browser. Download a copy to keep or upload it. The browser can preview supported classroom edits to timings, calibration and thresholds. The preview reads values from the supported sketch structure. Compile any other edits in Arduino IDE. Stop preview to restore the original emulated program. For the custom pattern editor, choose Create and then Get code.

Tap Wiring to see the wiring table. Select a row to locate its endpoints or print it. In Sprout Garden, pick a sample or tap the probe to change samples. Results keeps the eight most recent readings during a session.

## Make a signal

Tap Create in the lighthouse player. Tap a dot to make a long flash or a bar to make a short one. Add up to six flashes, then select Get code to download Signal.ino. This loop uses the same D13 wiring. The sun toggles daylight. Use the target icon to explore the individual objects.

## How it runs

Three.js renders the two worlds. The guided workbench checks the specified connections and gates the simulated outputs for incomplete paths. The simulator assumes ideal components and supports the two supplied circuits. It does not model arbitrary circuits, shorts, corrosion, real soil chemistry, or live USB hardware. The garden uses the example calibration of 850 dry and 250 wet. The flower is a playful indicator, not a prediction of plant growth.

AVR8js executes the bundled Uno firmware. The composer loads the chosen array into the initialised data of the compiled Signal sketch before the virtual Uno starts. The lighthouse virtual clock replaces the blocking delay routine with a timed wait and AVR return, so the player can pause and seek. The garden worker drives ADC0 with the selected voltage and reads PORTB and UART. It sleeps between changes to save CPU. Disconnected sensor paths suppress readings. The sketch editor and circuit views are separate. Changes made in Arduino IDE only affect your own board until you rebuild the web app.

## Build from source

Use Node 22 or later. From this directory, run `npm install` then `npm run build`. Source is in src and circuit.js. GitHub Pages serves main at the repository root. Commit the generated app.js and editor.js when rebuilding.

The .hex files in src were compiled for Arduino Uno using Arduino AVR Boards 1.8.8. To check the supplied programs with Arduino CLI and full-instruction AVR emulation, run

```
arduino-cli compile --fqbn arduino:avr:uno --output-dir build/Beacon Beacon
arduino-cli compile --fqbn arduino:avr:uno --output-dir build/Soil Soil
npm test
```

If changing firmware, copy the resulting .ino.hex files to src/Beacon.hex and src/Soil.hex. Check the delay symbol byte address with avr-nm on the Beacon ELF. For the optional Signal template, compile Signal/Signal.ino, save the hex to src/Signal.hex and check delay and __data_load_start against the constants in src/engine.js. Update src/engine.js, the activity timing and expectations as needed. Run the build and tests again.

Three.js, AVR8js, Fredoka and Nunito notices are in assets. The original classroom illustrations support the no-WebGL fallback. References are in the teacher guide.
