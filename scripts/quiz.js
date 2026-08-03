async function clickText(partial) {
  const b = [...document.querySelectorAll('button')].find((x) =>
    x.innerText.includes(partial),
  )
  if (!b) throw new Error('missing ' + partial)
  b.click()
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
await clickText('Trap')
await sleep(150)
await clickText('Continuar')
await sleep(200)
await clickText('Treino')
await sleep(150)
await clickText('Continuar')
await sleep(200)
await clickText('Noite')
await sleep(150)
await clickText('Continuar')
await sleep(200)
await clickText('Alta')
await sleep(150)
await clickText('Continuar')
await sleep(200)
await clickText('Misto')
await sleep(150)
await clickText('Revelar')
return 'started'
