import { execSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

function sh(cmd) {
  return execSync(cmd, { encoding: 'utf8', shell: 'cmd.exe' })
}

function browserEval(code) {
  // Write to temp file and use node to call via bash-friendly path
  writeFileSync('C:/tmp/beval.js', code)
  // wmux.cmd via cmd - pass code carefully
  const escaped = code.replace(/"/g, '\\"')
  return sh(`wmux browser eval "${escaped}"`)
}

function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)
}

sh('wmux browser open http://127.0.0.1:5173/')
sleep(900)

console.log(
  browserEval(
    "[...document.querySelectorAll('button')].find(b=>b.innerText.includes('Recomend')).click(); 'opened'",
  ),
)
sleep(800)

const steps = [
  "document.querySelectorAll('button.chip')[0].click(); 'g'",
  "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Continuar').click(); document.body.innerText.match(/ETAPA[^\\n]*/)[0]",
  "document.querySelectorAll('button.chip')[1].click(); 'm'",
  "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Continuar').click(); document.body.innerText.match(/ETAPA[^\\n]*/)[0]",
  "document.querySelectorAll('button.chip')[2].click(); 't'",
  "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Continuar').click(); document.body.innerText.match(/ETAPA[^\\n]*/)[0]",
  "document.querySelectorAll('button.chip')[2].click(); 'e'",
  "[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Continuar').click(); document.body.innerText.match(/ETAPA[^\\n]*/)[0]",
  "document.querySelectorAll('button.chip')[1].click(); 'd'",
  "[...document.querySelectorAll('button')].find(b=>b.innerText.includes('Revelar')).click(); 'run'",
]

for (const code of steps) {
  try {
    console.log(browserEval(code))
  } catch (err) {
    console.error('fail', err.stdout || err.message)
  }
  sleep(500)
}

sleep(4000)
const text = sh('wmux browser get-text')
writeFileSync('C:/tmp/spotify-result.txt', text)
console.log(text.slice(0, 2200))
