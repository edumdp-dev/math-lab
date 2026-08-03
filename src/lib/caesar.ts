const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const alpha = 'abcdefghijklmnopqrstuvwxyz'

export function caesarShift(text: string, k: number): string {
  const shift = ((k % 26) + 26) % 26
  let out = ''
  for (const ch of text) {
    const up = ALPHA.indexOf(ch)
    if (up !== -1) {
      out += ALPHA[(up + shift) % 26]
      continue
    }
    const lo = alpha.indexOf(ch)
    if (lo !== -1) {
      out += alpha[(lo + shift) % 26]
      continue
    }
    out += ch
  }
  return out
}

export function caesarEncrypt(text: string, k: number): string {
  return caesarShift(text, k)
}

export function caesarDecrypt(text: string, k: number): string {
  return caesarShift(text, -k)
}
