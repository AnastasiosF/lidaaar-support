const search = document.querySelector('input[type="search"]');
const statusLine = document.querySelector('[role="status"]');
const sections = document.querySelectorAll('section:not(#contact)');
search.parentElement.hidden = false;
function filterTopics() {
  const query = search.value.trim().toLowerCase();
  const terms = query.split(/\s+/);
  let count = 0;
  for (const section of sections) {
    const title = section.querySelector('h2').textContent;
    for (const item of section.querySelectorAll('details')) {
      const text = (title + ' ' + item.textContent).toLowerCase();
      item.hidden = !terms.every(term => text.includes(term));
      if (!item.hidden) count++;
    }
    section.hidden = !section.querySelector('details:not([hidden])');
  }
  statusLine.hidden = !query;
  statusLine.textContent = count ? count + (count === 1 ? ' answer' : ' answers') : 'No matches. Try another term or contact support below.';
}
search.addEventListener('input', filterTopics);
document.querySelector('aside').addEventListener('click', event => {
  if (event.target.closest('a')) {
    search.value = '';
    filterTopics();
  }
});
