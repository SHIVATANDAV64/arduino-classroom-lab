// A small, closed grammar for the three classroom sketches. Consume every
// token so an unsupported change never silently runs a different program.
function tokens(text) {
  return text.match(/\/\/[^\r\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\r\n])*"|[a-zA-Z_]\w*|\d+|>=|<=|&&|\+\+|\n|\S/g) || []
}

export function parsePreview(name, source) {
  if (!['Beacon','Signal','Soil'].includes(name) || typeof source !== 'string')
    return {ok:false, message:'Choose a classroom sketch first.'}
  const text = source.replace(/\r\n?/g, '\n')
  // C++ joins continued lines before removing comments.
  const continuation = /(?:\\|\?\?\/)[ \t]*\n/.exec(text)
  if (continuation) return {ok:false, line:text.slice(0,continuation.index).split('\n').length,
    message:'Remove the line continuation so the preview can read each line.'}
  const input = []
  let line = 1
  for (const word of tokens(text)) {
    if (word !== '\n' && !word.startsWith('//') && !word.startsWith('/*')) input.push({word,line})
    line += word.split('\n').length - 1
  }
  let i = 0
  const peek = () => input[i]?.word
  function fail(message, at = i) {
    const error = new SyntaxError(message)
    error.line = input[at]?.line ?? line
    throw error
  }
  function expect(code, hint) {
    for (const word of tokens(code)) {
      if (peek() !== word) fail(hint || `Expected ${word} here. Keep the original sketch structure.`)
      i++
    }
  }
  function number(label, min, max) {
    const value = Number(peek())
    if (!/^(0|[1-9]\d*)$/.test(peek()) || value < min || value > max)
      fail(`Use a whole number from ${min} to ${max} for ${label}.`)
    i++
    return value
  }
  function delay(min = 200) {
    expect('delay(')
    const ms = number('the delay in milliseconds', min, 4294967295)
    expect(');')
    return ms
  }
  function lights() {
    expect('const byte lamp = 13;', 'Keep the lamp on pin 13.')
    const signal = name === 'Signal'
    const flashes = []
    if (signal) {
      expect('volatile unsigned int flashes[6] = {')
      let slots = 0
      while (peek() !== '}') {
        if (slots === 6) fail('The array has room for six numbers.')
        if (peek() === '0') {
          if (!slots) fail('Start with a flash of at least 200 ms.')
          i++
        } else {
          if (slots > flashes.length) fail('Zero ends the message. Move all flashes before the first zero.')
          flashes.push(number('each flash in milliseconds', 200, 65535))
        }
        slots++
        if (peek() !== '}') expect(',')
      }
      if (!flashes.length) fail('Add at least one flash.')
      expect('};')
    }
    expect('void setup() { pinMode(lamp, OUTPUT); }')
    if (signal) {
      expect('void loop() { for (byte i = 0; i < 6 && flashes[i]; ++i) {')
      expect('digitalWrite(lamp, HIGH); delay(flashes[i]); digitalWrite(lamp, LOW);')
      expect('if (i < 5 && flashes[i + 1])')
      const gap = delay()
      expect('}')
      const pause = delay()
      expect('}')
      return [flashes.map((on,j) => ({on, off:j === flashes.length-1 ? pause : gap}))]
    }
    expect('void flash(int onTime) { digitalWrite(lamp, HIGH); delay(onTime); digitalWrite(lamp, LOW); }')
    expect('void loop() {')
    const groups = []
    let group = []
    while (peek() !== '}') {
      if (groups.length === 3) fail('Keep three weather signals. Use gaps under 1000 ms inside a signal.')
      expect('flash(', 'Use flash(ms) followed by delay(ms) in the loop.')
      const on = number('each flash in milliseconds', 200, 32767)
      expect(');')
      const off = delay()
      group.push({on,off})
      if (off >= 1000) {
        groups.push(group)
        group = []
      }
    }
    if (groups.length !== 3) fail('Make three weather signals. End each with a delay of at least 1000 ms.', group.length ? i - 3 : i)
    expect('}')
    return groups
  }
  function garden() {
    expect('const byte red = 8; const byte green = 9;', 'Keep red on pin 8 and green on pin 9.')
    expect('const int dryReading =')
    const dry = number('dryReading', 1, 1023)
    expect('; const int wetReading =')
    const wet = number('wetReading', 0, dry-1)
    expect('; void setup() { pinMode(red, OUTPUT); pinMode(green, OUTPUT); Serial.begin(9600); }')
    expect('void loop() { int raw = analogRead(A0);')
    expect('long score = map(raw, dryReading, wetReading, 0, 100); score = constrain(score, 0, 100);')
    expect('bool balanced = score >=')
    const low = number('the lower green score', 0, 100)
    expect('&& score <=')
    const high = number('the upper green score', low, 100)
    expect('; digitalWrite(red, balanced ? LOW : HIGH); digitalWrite(green, balanced ? HIGH : LOW);')
    expect('Serial.print("A0="); Serial.print(raw); Serial.print("  Score="); Serial.print(score);')
    expect('if (score <')
    expect(String(low), `Set the Too dry check to score < ${low} so it matches the green range.`)
    expect(') Serial.println("  Too dry"); else if (score >')
    expect(String(high), `Set the Too wet check to score > ${high} so it matches the green range.`)
    expect(') Serial.println("  Too wet"); else Serial.println("  Balanced");')
    const period = delay(50)
    expect('}')
    return {dry, wet, low, high, period}
  }
  try {
    const result = name === 'Soil' ? garden() : {groups:lights()}
    if (peek() !== undefined) fail('Remove the extra code after loop().')
    return {ok:true, message:'Preview ready.', ...result}
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error
    return {ok:false, line:error.line, message:error.message}
  }
}
