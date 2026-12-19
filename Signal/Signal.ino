// My lighthouse message. Each number is a flash in milliseconds.
// 400 is short. 1200 is long. 0 ends the message.
const byte lamp = 13;
volatile unsigned int flashes[6] = {400, 1200, 400, 0, 0, 0};

void setup() {
  pinMode(lamp, OUTPUT);
}

void loop() {
  for (byte i = 0; i < 6 && flashes[i]; ++i) {
    digitalWrite(lamp, HIGH);
    delay(flashes[i]);
    digitalWrite(lamp, LOW);
    if (i < 5 && flashes[i + 1]) delay(400);
  }
  delay(2000);
}
