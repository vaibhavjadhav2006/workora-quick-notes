
const path = require('node:path');
const crypto = require('node:crypto');
const express = require('express');
const { createStore } = require('./store');

const app = express();
const PORT = process.env.PORT || 3000;
const MAX_LENGTH = 500;

const notes = createStore(
  path.join(__dirname, 'data', 'notes.json'),
  []
);

app.use(express.json({ limit: '10kb' }));

app.use(
  express.static(path.join(__dirname, 'public'))
);

// GET API - Fetch all notes
app.get('/api/notes', (req, res) => {
  const list = notes.all().sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );

  res.json(list);
});

// POST API - Add a new note
app.post('/api/notes', (req, res) => {
  const text = req.body?.text;

  if (typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({
      error: 'Note cannot be empty.'
    });
  }

  const trimmedText = text.trim();

  if (trimmedText.length > MAX_LENGTH) {
    return res.status(400).json({
      error: 'Note is too long.'
    });
  }

  const note = {
    id: crypto.randomUUID(),
    text: trimmedText,
    createdAt: new Date().toISOString()
  };

  const list = [...notes.all(), note];

  notes.save(list);

  res.status(201).json(note);
});

// DELETE API - Delete a note
app.delete('/api/notes/:id', (req, res) => {
  const list = notes.all();

  const updatedList = list.filter(
    note => note.id !== req.params.id
  );

  if (updatedList.length === list.length) {
    return res.status(404).json({
      error: 'Note not found.'
    });
  }

  notes.save(updatedList);

  res.status(204).end();
});

// Handle unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({
    error: 'There is no API route at this address.'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  const status = err.status || err.statusCode || 500;

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    error: status >= 500
      ? 'Something went wrong on the server.'
      : err.message
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Quick Notes is running at http://localhost:${PORT}`);
});
