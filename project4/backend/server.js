const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, '../frontend')));

let links = [
  { id: 1, title: 'Express docs', url: 'https://expressjs.com/' },
  { id: 2, title: 'MDN Web Docs', url: 'https://developer.mozilla.org/' }
];

app.get('/api/links', (req, res) => {
  res.json({ success: true, links });
});

app.post('/api/links', (req, res) => {
  const { title, url } = req.body;

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Link title is required and must be a non-empty string.'
    });
  }

  if (!url || typeof url !== 'string' || !url.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Link URL is required and must be a non-empty string.'
    });
  }

  const newLink = {
    id: links.length ? links[links.length - 1].id + 1 : 1,
    title: title.trim(),
    url: url.trim()
  };

  links.push(newLink);
  res.status(201).json({ success: true, link: newLink });
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, '../frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
