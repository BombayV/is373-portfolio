const output = document.querySelector('#group-output');
fetch('/team/api/guides').then(response => {
  if (!response.ok) throw new Error('Unavailable');
  return response.json();
}).then(guides => {
  output.replaceChildren();
  if (!guides.length) {
    const note = document.createElement('p');
    note.textContent = 'The AI draft is awaiting a real editorial decision. No guide is approved in the public library yet.';
    output.append(note);
    return;
  }
  const guide = guides[0];
  const title = document.createElement('h3');
  title.textContent = guide.title;
  const summary = document.createElement('p');
  summary.textContent = guide.summary;
  const decision = document.createElement('p');
  decision.textContent = 'Approved by account ' + guide.reviewer + '. Review note: ' + guide.review_note;
  const link = document.createElement('a');
  link.href = '/team/?guide=' + encodeURIComponent(guide.id);
  link.textContent = 'Open the published guide and its citations';
  output.append(title, summary, decision, link);
}).catch(() => {
  output.textContent = 'Open the hosted team system to check the current library. Live publication status is temporarily unavailable here.';
});
