const $ = id => document.getElementById(id)
let stopMission

// A face for each caller. The same characters come back to say thank you.
function postcard(soil, won) {
  const scene = soil
    ? `<path fill="#a8e17a" stroke="none" d="M0 99Q68 63 160 98Q220 62 320 90V128H0Z"/>
       <path fill="#42c778" d="M160 63Q160 24 121 24Q119 58 160 55Q157 13 200 14Q203 50 160 49Z"/>
       <path fill="#ff885b" d="M117 66H203L195 107Q194 114 185 114H135Q126 114 125 107Z"/>
       <rect x="111" y="57" width="98" height="16" rx="6" fill="#ffbf76"/> `
    : `<path d="M160 76V14L181 20L160 27" fill="#ff6551"/>
       <path fill="#fffdf1" d="M125 75L132 36H186L195 75Z"/>
       <rect x="123" y="30" width="72" height="10" rx="5" fill="#ff704d"/>
       <path d="M146 52V62M174 52V62" stroke="#428cea" stroke-width="15"/>
       <path fill="#ffb728" d="M96 72H224Q214 117 160 117Q108 117 96 72Z"/>
       <path d="M0 104Q20 94 40 104T80 104T120 104T160 104T200 104T240 104T280 104T320 104V128H0" fill="#4fafff" stroke="white"/>`
  return `<svg class="lesson-art" viewBox="0 0 320 128" aria-hidden="true" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
    <circle cx="54" cy="43" r="21" fill="#ffdc61" stroke="none"/>
    <path fill="#fff" stroke="none" d="M227 51a13 13 0 0 1 13-14a20 20 0 0 1 39 0q17 0 17 14Z"/>
    ${scene}
    <path d="M140 86v4M180 86v4" stroke-width="6"/>
    <path d="${won?'M153 90q7 11 14 0':'M155 94q5-7 10 0'}" fill="none"/>
    <g class="lesson-sparks" fill="#ffe04b" stroke-width="2.5">
      <path id="spark" d="M90 39l4 11 10 4-10 4-4 11-4-11-10-4 10-4Z"/>
      <use href="#spark" x="143" y="14"/>
      ${won?'<use href="#spark" x="118" y="-33"/><use href="#spark" x="-26" y="35"/>':''}
    </g>
  </svg>`
}

export function startLesson({soil, pop, modal, icon, beep, jump, changeWater, isWired}) {
  stopMission?.()
  const bar = $('mission')
  const challenges = soil ? [
    ['I’m thirsty!', 'Tap Water until the light turns green.'],
    ['Green means just right!', 'Keep watering. Find the next red.'],
    ['Oops, too wet!', 'Tap Dry out to get back to green.']
  ] : [
    ['A storm is coming!', 'Send three quick flashes.'],
    ['The storm has passed.', 'Send two flashes for big waves.'],
    ['The sea is calm!', 'Send one long flash.']
  ]
  const intro = soil
    ? 'I’m Pip! My sensor tells the Arduino how wet my soil is. Help me find out why the red light can mean two different things.'
    : 'Ahoy! I’m Dot. In our game, the lighthouse sends me secret messages. Tap a weather button and count the flashes.'
  const recap = soil
    ? 'Red can mean too dry or too wet. The Arduino checks my score and turns on green from 35 to 65. That’s my happy spot!'
    : 'You sent all three messages! The Arduino switches the light on and off. The time it waits makes a flash long or short.'

  function card(won) {
    const title = soil ? (won ? 'Pip is happy!' : 'Pip’s thirsty garden')
      : (won ? 'Dot made it home!' : 'Guide Dot home')
    pop(title, `${postcard(soil, won)}<p>${won ? recap : intro}</p>
      <button id="lesson-go" class="primary">${won ? 'Keep exploring' : 'Start mission'} ${icon('arrow')}</button>`, 'lesson')
    $('lesson-go').onclick = () => {
      modal.close()
      if (!won) play()
    }
  }

  function play() {
    let step = 0
    const events = new AbortController()
    const opts = {signal: events.signal}
    const stop = () => {
      events.abort()
      bar.hidden = true
      bar.replaceChildren()
      stopMission = null
    }
    stopMission = stop
    window.addEventListener('hashchange', stop, opts)
    bar.innerHTML = `<div class="lesson-strip">
      <span class="lesson-count"></span>
      <div class="lesson-text" role="status" aria-atomic="true"></div>
      <button class="lesson-prize" hidden>Finish ${icon('star')}</button>
      <button class="lesson-end" aria-label="End mission">${icon('close')}</button>
    </div>`
    bar.hidden = false
    const count = bar.querySelector('.lesson-count')
    const message = bar.querySelector('.lesson-text')
    const prize = bar.querySelector('.lesson-prize')
    bar.querySelector('.lesson-end').onclick = stop
    prize.onclick = () => { stop(); card(true) }

    function show(hint) {
      if (step === 3) {
        count.innerHTML = icon('star')
        message.innerHTML = '<b>Mission complete!</b>'
        prize.hidden = false
        return
      }
      count.textContent = (step + 1) + '/3'
      const [story, action] = challenges[step]
      message.innerHTML = isWired()
        ? `<b>${story}</b> ${hint || action}`
        : '<b>Missing wire!</b> Finish building the circuit first.'
    }

    function check(signal) {
      if (step === 3 || modal.open) return
      if (!isWired()) return show()
      if (soil) {
        const water = +$('water').value
        if (step === 1 && water <= 65) return
        if (step !== 1 && (water < 35 || water > 65)) {
          return show(water < 35 ? 'Add water to reach 35.' : 'Dry out to reach 65.')
        }
      } else if (signal !== 2 - step) {
        return show(['Tap Storm for three flashes.', 'Tap Big waves for two.', 'Tap Calm sea for one.'][step])
      }
      step++
      beep(600 + step * 120)
      show()
    }

    if (soil) changeWater(15)
    else jump(0)
    // Only deliberate controls count. The light also cycles on its own.
    $('dock').addEventListener('click', e => {
      if (soil && e.target.closest('#dry,#wet')) check()
      const button = e.target.closest('.seq')
      if (!soil && button) check(+button.dataset.i)
    }, opts)
    if (soil) $('water').addEventListener('input', () => check(), opts)
    $('world').addEventListener('tapworld', ({detail}) => {
      if (soil && detail === 'can') check()
      if (!soil && detail === 'tower') check(+document.body.dataset.weather)
    }, opts)
    modal.addEventListener('close', () => show(), opts)
    show()
    $('dock').scrollIntoView({block: 'nearest'})
  }
  card(false)
}
