// This is a simulation. The demo inbox and the journal live in this tab.
const pageAfterVerification = 'dashboard';

const byId = id => document.getElementById(id);
function show(id) {
  for (const section of document.querySelectorAll('article section')) {
    section.hidden = section.id !== id;
  }
  const title = byId(id).querySelector('h1');
  document.title = title.textContent + ' · Fieldnotes';
  title.tabIndex = -1;
  title.focus();
}

byId('create').addEventListener('submit', event => {
  event.preventDefault();
  show('inbox');
});

byId('verify').addEventListener('click', event => {
  event.preventDefault();
  show(pageAfterVerification);
});

byId('save').addEventListener('click', event => {
  event.currentTarget.textContent = 'Walk saved';
  event.currentTarget.disabled = true;
});

byId('reset').addEventListener('click', () => {
  byId('save').disabled = false;
  byId('save').textContent = 'Save walk';
  show('signup');
});
