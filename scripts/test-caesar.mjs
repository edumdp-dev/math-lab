import { execSync } from 'node:child_process'

function sh(cmd) {
  return execSync(cmd, { encoding: 'utf8', shell: 'cmd.exe' })
}
function ev(code) {
  const esc = code.replace(/"/g, '\\"')
  return sh(`wmux browser eval "${esc}"`)
}
function sleep(ms) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)
}

sh('wmux browser open http://127.0.0.1:4173/')
sleep(900)
ev(`[...document.querySelectorAll('button')].find(b=>b.innerText.includes('Cifra')).click();'c'`)
sleep(700)

// React controlled setter
console.log(
  ev(`
function setNative(el, val) {
  const desc = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value');
  desc.set.call(el, val);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}
setNative(document.getElementById('plain'), 'ABC');
setNative(document.getElementById('cipher'), '');
JSON.stringify({p:document.getElementById('plain').value,c:document.getElementById('cipher').value})
`),
)

console.log(ev(`[...document.querySelectorAll('button')].find(b=>b.innerText.includes('Criptografar')).click();'e'`))
sleep(1200)
console.log('enc', ev(`JSON.stringify({p:document.getElementById('plain').value,c:document.getElementById('cipher').value})`))

console.log(ev(`[...document.querySelectorAll('button')].find(b=>b.innerText.includes('Descriptografar')).click();'d'`))
sleep(1200)
console.log('dec', ev(`JSON.stringify({p:document.getElementById('plain').value,c:document.getElementById('cipher').value})`))
