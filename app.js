
// Quick Notes Application - Frontend JavaScript

const MAX = 500;

const form = document.querySelector('#note-form');
const input = document.querySelector('#note-text');
const saveButton = document.querySelector('#save');
const list = document.querySelector('#notes');
const empty = document.querySelector('#empty');
const count = document.querySelector('#count');
const chars = document.querySelector('#chars');
const formError = document.querySelector('#form-error');

// Load all notes from the server
async function loadNotes() {
  try {
    const res = await fetch('/api/notes');

    if (!res.ok) {
      throw new Error(`Server error: ${res.status}`);
    }

    const notes = await res.json();
    render(notes);

  } catch (err) {
    count.textContent = 'Could not load your notes. Is the server running?';
  }
}

// Display notes on the page
function render(notes) {
  list.replaceChildren(...notes.map(noteItem));

  empty.hidden = notes.length > 0;

  count.textContent =
    notes.length === 1 ? '1 note' : `${notes.length} notes`;
}

// Create one note element
function noteItem(note) {
  const item = document.createElement('li');
  item.className = 'note';
  item.dataset.id = note.id;

  const text = document.createElement('p');
  text.textContent = note.text;

  const meta = document.createElement('div');
  meta.className = 'note-meta';

  const time = document.createElement('time');
  time.dateTime = note.createdAt;

  time.textContent = new Date(note.createdAt).toLocaleString([], {
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'delete';
  del.textContent = 'Delete';
  del.setAttribute('aria-label', 'Delete this note');

  meta.append(time, del);
  item.append(text, meta);

  return item;
}

// Show error message
function showError(message) {
  formError.textContent = message;
  formError.hidden = !message;
}

// Character counter
input.addEventListener('input', () => {
  chars.textContent = `${input.value.length} / ${MAX}`;
});

// Ctrl + Enter to save note
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
    form.requestSubmit();
  }
});

// Save new note
form.addEventListener('submit', async (event) => {
  event.preventDefault();

  saveButton.disabled = true;
  showError('');

  try {
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: input.value
      })
    });

    const data = await res.json();

    if (!res.ok) {
      showError(data.error || 'Could not save note.');
      return;
    }

    input.value = '';
    chars.textContent = `0 / ${MAX}`;

    showError('');

    await loadNotes();

  } catch (err) {
    showError('Server connection failed. Please try again.');

  } finally {
    saveButton.disabled = false;
  }
});

// Delete note
list.addEventListener('click', async (event) => {
  const button = event.target.closest('button.delete');

  if (!button) return;

  const item = button.closest('.note');

  try {
    const res = await fetch(`/api/notes/${item.dataset.id}`, {
      method: 'DELETE'
    });

    if (res.ok || res.status === 404) {
      showError('');
      await loadNotes();

    } else {
      const data = await res.json();
      showError(data.error || 'Could not delete note.');
    }

  } catch (err) {
    showError('Could not connect to the server. Please try again.');
  }
});

// Load notes when page opens
loadNotes();
