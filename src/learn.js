const $ = id => document.getElementById(id)
let stopMission
const earned = new Set()

function progress(soil, step) {
  window.dispatchEvent(new CustomEvent('labprogress', {detail: {soil, step}}))
}

// A face for each caller. The same characters come back to say thank you.
function postcard(soil, won) {
  const scene = soil
    ? `<g stroke="#fff6d7" stroke-width="9">
         <path d="M0 68H320M0 91H320"/>
         <path d="M8 54V110M38 54V110M68 54V110M98 54V110M221 54V110M251 54V110M281 54V110M311 54V110"/>
       </g>
       <path fill="#a8e17a" stroke="none" d="M0 99Q68 63 160 98Q220 62 320 90V128H0Z"/>
       <path fill="#68c788" stroke="none" d="M0 119Q94 90 171 116Q221 98 320 103V128H0Z"/>
       <ellipse cx="160" cy="114" rx="53" ry="6" fill="#309e75" opacity=".54" stroke="none"/>
       <path fill="#42c778" d="M160 63Q160 24 121 24Q119 58 160 55Q157 13 200 14Q203 50 160 49Z"/>
       ${won ? `<g class="lesson-bloom" stroke-width="2.5"><path d="M160 58V25"/>
         <g fill="#ffce31">${Array.from({length:8}, (_,i) => `<ellipse cx="160" cy="13" rx="6" ry="10" transform="rotate(${45*i} 160 25)"/>`).join('')}</g>
         <circle cx="160" cy="25" r="10" fill="#bd6135"/></g>` : ''}
       <path fill="#ff885b" d="M117 66H203L195 107Q194 114 185 114H135Q126 114 125 107Z"/>
       <rect x="111" y="57" width="98" height="16" rx="6" fill="#ffbf76"/> `
    : `<path d="M-30 97L54 68L102 100H-30Z" fill="#297b8d" stroke="none"/>
       <g stroke-width="2.5">
         <path d="M41 80L48 35H62L68 80Z" fill="#fff"/>
         <path d="M46 51L64 51L66 63H44Z" stroke="none" fill="#fa6349"/>
         <path d="M48 36V23H62V36H48Z" fill="#ffdd5c"/>
         <path d="M42 23L55 13L68 23Z" fill="#ef6242"/>
       </g>
       <path d="M63 26L149 9V46L63 32Z" fill="#fff4b6" opacity=".82" stroke="none"/>
       <path d="M0 104Q20 82 40 96T80 96T120 96H320V126H0Z" fill="#1983cb" stroke="none"/>
       <path d="M160 76V14L181 20L160 27" fill="#ff6551"/>
       <path fill="#fffdf1" d="M125 75L132 36H186L195 75Z"/>
       <rect x="123" y="30" width="72" height="10" rx="5" fill="#ff704d"/>
       <path d="M146 52V62M174 52V62" stroke="#428cea" stroke-width="15"/>
       <path fill="#ffb728" d="M96 72H224Q214 117 160 117Q108 117 96 72Z"/>
       <path d="M0 104Q20 94 40 104T80 104T120 104T160 104T200 104T240 104T280 104T320 104V128H0" fill="#4fafff" stroke="white"/>`
  return `<svg class="lesson-art" viewBox="0 0 320 128" aria-hidden="true" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
    ${soil ? '<circle cx="54" cy="36" r="21" fill="#ffdc61" stroke="none"/>' : ''}
    <path fill="#fff" stroke="none" d="M227 51a13 13 0 0 1 13-14a20 20 0 0 1 39 0q17 0 17 14Z"/>
    ${scene}
    <path d="M140 86v4M180 86v4" stroke-width="6"/>
    <path d="M129 94h4M187 94h4" stroke="#fa6647" stroke-width="5"/>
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
    ['I’m thirsty!', 'Tap Water until you see green.'],
    ['Just right!', 'Add water. When does red return?'],
    ['Too wet!', 'Tap Dry out to bring back green.']
  ] : [
    ['Storm ahead!', 'Send three quick flashes.'],
    ['I see big waves!', 'Send two quick flashes.'],
    ['Calm at last!', 'Guide me home with one long flash.']
  ]
  const intro = soil
    ? 'I’m Pip. My red light is on! Am I thirsty or sitting in a puddle? Try both and watch my soil sensor’s score.'
    : 'I’m Dot. A storm is rolling in and I need to get home! In our game, tap the weather buttons to send me messages in flashes of light.'
  const recap = soil
    ? 'You found both reds! My sensor tells the Arduino how wet my soil is. It lights up green from 35 to 65. Next time you see red, check my score first!'
    : 'I saw your long flash and sailed home! The Arduino kept the light on longer that time. Change the wait, and you change the message.'
  const badge = soil ? 'Plant detective' : 'Light keeper'

  function card(won) {
    const title = soil ? (won ? 'Pip is happy!' : 'Pip’s thirsty garden')
      : (won ? 'Dot made it home!' : 'Guide Dot home')
    pop(title, `<div class="lesson-scene">${postcard(soil, won)}
        ${won ? `<button id="lesson-seal" aria-label="Stamp your ${badge} badge">
          <span class="lesson-medal"><span>${icon(soil ? 'leaf' : 'beacon')}</span></span>
          <span class="lesson-press">Stamp it!</span></button>` : ''}
      </div>
      ${won || earned.has(soil) ? `<h3 class="lesson-earned">${icon('star')}${badge} badge earned!</h3>` : ''}
      <p>${won ? recap : intro}</p>
      <button id="lesson-go" class="primary">${won ? 'Keep exploring' : 'Start mission'} ${icon('arrow')}</button>`, 'lesson')
    if (won) {
      const stamp = $('lesson-seal')
      stamp.onclick = () => {
        beep(330)
        stamp.classList.add('stamped')
        stamp.querySelector('.lesson-press').textContent = 'Stamped!'
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          stamp.querySelector('.lesson-medal').animate([
            {transform:'rotate(9deg) scale(1.32)'}, {transform:'rotate(-4deg) scale(.84)',offset:.55},
            {transform:'scale(1.08)',offset:.8}, {transform:'scale(1)'}
          ], {duration:400})
        }
      }
    }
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
      progress(soil, -1)
    }
    stopMission = stop
    window.addEventListener('hashchange', stop, opts)
    bar.innerHTML = `<div class="lesson-strip">
      <span class="lesson-count"></span>
      <div class="lesson-text" role="status" aria-atomic="true"></div>
      <button class="lesson-prize" hidden>My badge ${icon('star')}</button>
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
        message.innerHTML = soil ? '<b>Pip is blooming!</b>' : '<b>Dot is home!</b>'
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
      if (step === 3) earned.add(soil)
      beep(600 + step * 120)
      show()
      progress(soil, step)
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
    progress(soil, 0)
    $('dock').scrollIntoView({block: 'nearest'})
  }
  card(false)
}
