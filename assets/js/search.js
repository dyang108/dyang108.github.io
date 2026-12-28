const field = document.querySelector('#query')
const rows = [...document.querySelectorAll('#results li')]
const statusLine = document.querySelector('#results-count')
const url = new URL(location.href)
let index = {}
let limited = false
field.value = url.searchParams.get('q') || ''

function filter() {
  const terms = field.value.toLowerCase().trim().split(/\s+/)
  let count = 0
  for (const row of rows) {
    const href = row.querySelector('a').getAttribute('href')
    const text = (row.textContent + ' ' + href + ' ' + (index[href] || '')).toLowerCase()
    row.hidden = !terms.every(term => text.includes(term))
    if (!row.hidden) count++
  }
  statusLine.textContent = (count ? count + (count === 1 ? ' match' : ' matches') : 'No matches. Try another word.') +
    (limited ? ' Searching titles only.' : '')
}

field.addEventListener('input', filter)
field.form.addEventListener('submit', event => {
  event.preventDefault()
  url.searchParams.set('q', field.value)
  history.replaceState(null, '', url)
  filter()
})
filter()
fetch('/search_data.json')
  .then(response => response.json())
  .then(data => { index = data })
  .catch(() => { limited = true })
  .finally(filter)
