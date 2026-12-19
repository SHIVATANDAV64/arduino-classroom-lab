// Example calibration: high readings mean drier soil.
const byte red = 8;
const byte green = 9;
const int dryReading = 850;
const int wetReading = 250;

void setup() {
  pinMode(red, OUTPUT);
  pinMode(green, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int raw = analogRead(A0);
  long score = map(raw, dryReading, wetReading, 0, 100);
  score = constrain(score, 0, 100);
  bool balanced = score >= 35 && score <= 65;

  digitalWrite(red, balanced ? LOW : HIGH);
  digitalWrite(green, balanced ? HIGH : LOW);

  Serial.print("A0=");
  Serial.print(raw);
  Serial.print("  Score=");
  Serial.print(score);
  if (score < 35) Serial.println("  Too dry");
  else if (score > 65) Serial.println("  Too wet");
  else Serial.println("  Balanced");
  delay(250);
}
