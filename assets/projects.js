const search = document.getElementById('search')
const clear = document.getElementById('clear')
const buttons = [...document.querySelectorAll('.filters button')]
const results = document.getElementById('count')
const projects = [...document.querySelectorAll('#projects li')].map(row => ({
  row,
  text: (row.textContent + ' ' + row.querySelector('.feature').href).toLowerCase(),
  group: row.dataset.group
}))

function filterProjects(group) {
  const terms = search.value.toLowerCase().trim().split(/\s+/)
  let count = 0
  for (const project of projects) {
    project.row.hidden = (group && group !== project.group) || !terms.every(term => project.text.includes(term))
    if (!project.row.hidden) count++
  }
  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.textContent === (group || 'All')))
  }
  results.textContent = count ? count + (count === 1 ? ' project' : ' projects') : 'No matching projects'
  clear.hidden = count > 0
}

function update(group = currentGroup()) {
  const url = new URL(location.href)
  if (group) url.searchParams.set('topic', group)
  else url.searchParams.delete('topic')
  if (search.value) url.searchParams.set('q', search.value)
  else url.searchParams.delete('q')
  history.replaceState(null, '', url)
  filterProjects(group)
}

function currentGroup() {
  const group = new URLSearchParams(location.search).get('topic')
  return projects.some(project => project.group === group) ? group : ''
}

buttons.forEach((button, index) => {
  button.addEventListener('click', () => update(index ? button.textContent : ''))
})
search.addEventListener('input', () => update())
clear.addEventListener('click', () => {
  search.value = ''
  update('')
  search.focus()
})
search.value = new URLSearchParams(location.search).get('q') || ''
filterProjects(currentGroup())
document.getElementById('tools').hidden = false
