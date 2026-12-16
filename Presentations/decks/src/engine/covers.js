// Hand-drawn covers for the ten starter books, so the decks work offline
const art = {
  OL893414W: ['#e7843b', '#fff', ['Dune'], `<circle cx="140" cy="92" r="38" fill="#ffdf94"/><path d="M0 190Q60 130 120 175T200 150V300H0z" fill="#b9541d"/><path d="M0 235Q80 180 200 225V300H0z" fill="#6f2a10"/>`, 'Frank Herbert'],
  OL27482W: ['#1f6b4a', '#fff', ['The Hobbit'], `<path d="M0 220Q100 70 200 220V300H0z" fill="#2f8f5e"/><circle cx="100" cy="195" r="46" fill="#d7962c"/><circle cx="100" cy="195" r="46" fill="none" stroke="#7a4a12" stroke-width="7"/><path d="M100 149v92" stroke="#7a4a12" stroke-width="4"/><circle cx="112" cy="197" r="6" fill="#ffe9a8"/>`, 'J.R.R. Tolkien'],
  OL1168083W: ['#d0202e', '#fff', ['Nineteen', 'Eighty-Four'], `<path d="M14 180Q100 90 186 180 100 270 14 180z" fill="#fff"/><circle cx="100" cy="180" r="40" fill="#111"/><circle cx="100" cy="180" r="15" fill="#d0202e"/><circle cx="114" cy="166" r="8" fill="#fff"/>`, 'George Orwell'],
  OL66554W: ['#f6bac4', '#3a1020', ['Pride and', 'Prejudice'], `<circle cx="74" cy="185" r="56" fill="#a3274a"/><circle cx="126" cy="185" r="56" fill="#2b3d73" fill-opacity=".88"/>`, 'Jane Austen'],
  OL450063W: ['#27382b', '#fff', ['Frankenstein'], `<path d="M116 78 58 190h38l-20 88 70-116h-40l30-84z" fill="#d3f55a"/>`, 'Mary Shelley'],
  OL468431W: ['#0f3f60', '#f4c95c', ['The Great', 'Gatsby'], `<g stroke="#f4c95c" stroke-width="5" fill="none"><path d="M100 270V130M100 270 60 138M100 270l40-132M100 270 24 162M100 270l76-108M100 270 4 208M100 270l96-62"/><path d="M0 270h200"/></g><path d="M62 270a38 38 0 0 1 76 0z" fill="#f4c95c"/>`, 'F. Scott Fitzgerald'],
  OL3140822W: ['#f3dfb4', '#222', ['To Kill a', 'Mockingbird'], `<path d="M0 232h200" stroke="#6b4426" stroke-width="9"/><path d="M46 178q24-38 62-22 20-26 40-8l20 6-20 10q-4 42-46 50l-74 26z" fill="#2a2a2a"/><circle cx="143" cy="154" r="4" fill="#fff"/><path d="M70 182q26-12 46 10-24 16-60 18z" fill="#c8452e"/>`, 'Harper Lee'],
  OL103123W: ['#1b1b1d', '#fff', ['Fahrenheit 451'], `<path d="M100 84q62 62 46 122a48 48 0 0 1-96 8q-4-40 26-62 0 22 14 28 22-40 10-96z" fill="#ff5a1f"/><path d="M102 168q34 34 20 66a26 26 0 0 1-48-4q0-22 18-34 2 12 8 14 6-18 2-42z" fill="#ffc93a"/>`, 'Ray Bradbury'],
  OL1095427W: ['#54408a', '#fff', ['Jane Eyre'], `<path d="M50 270V160a50 50 0 0 1 100 0v110z" fill="#ffe08a"/><path d="M100 110v160M50 180h100M50 225h100" stroke="#2e2154" stroke-width="7"/><path d="M50 270V160a50 50 0 0 1 100 0v110z" fill="none" stroke="#2e2154" stroke-width="9"/>`, 'Charlotte Brontë'],
  OL64365W: ['#cfeaf2', '#12343f', ['Brave New', 'World'], `${[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((c) => `<rect x="${24 + c * 40}" y="${112 + r * 38}" width="32" height="20" rx="10" fill="${r === 2 && c === 1 ? '#ff5a5f' : '#4aa3b8'}"/>`)).join('')}`, 'Aldous Huxley'],
}

export function coverSvg(id) {
  const a = art[id]
  if (!a) return null
  const [bg, fg, lines, body, author] = a
  const size = Math.min(30, Math.floor(310 / Math.max(...lines.map((l) => l.length))))
  const text = lines.map((l, i) => `<text x="100" y="${40 + i * (size + 2)}" font-size="${size}" font-weight="700">${l}</text>`).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300" width="200" height="300"><rect width="200" height="300" fill="${bg}"/>${body}<g fill="${fg}" text-anchor="middle" font-family="Helvetica,Arial,sans-serif">${text}<text x="100" y="292" font-size="12" ${body.includes('V300') || id === 'OL468431W' ? 'fill="#fff"' : ''}>${author}</text></g></svg>`
}

export const coverUri = (id) => {
  const s = coverSvg(id)
  return s && `data:image/svg+xml,${encodeURIComponent(s)}`
}
