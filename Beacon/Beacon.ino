// Our class invented these signals for a story at sea.
const byte lamp = 13;

void setup() {
  pinMode(lamp, OUTPUT);
}

void flash(int onTime) {
  digitalWrite(lamp, HIGH);
  delay(onTime);
  digitalWrite(lamp, LOW);
}

void loop() {
  // Calm sea: one long flash
  flash(1200);
  delay(2000);

  // Big waves: two short flashes
  flash(400);
  delay(400);
  flash(400);
  delay(2000);

  // Storm: three short flashes
  flash(400);
  delay(400);
  flash(400);
  delay(400);
  flash(400);
  delay(2000);
}
