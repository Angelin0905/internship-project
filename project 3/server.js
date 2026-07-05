const express = require('express');
const cors = require('cors');
const { initializeDatabase, getAllItems, getItemById, createItem, updateItem, deleteItem } = require('./db');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

initializeDatabase()
  .then(() => console.log('Database initialized'))
  .catch((error) => {
    console.error('Failed to initialize database:', error);
    process.exit(1);
  });

app.get('/items', async (req, res) => {
  try {
    const items = await getAllItems();
    res.json(items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to retrieve items' });
  }
});

app.get('/items/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'Invalid item ID' });
  }

  try {
    const item = await getItemById(id);
    if (!item) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(item);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to retrieve item' });
  }
});

app.post('/items', async (req, res) => {
  const { title, description } = req.body;
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ message: 'Title is required and must be a string' });
  }

  try {
    const createdItem = await createItem({ title: title.trim(), description: description?.trim() || '' });
    res.status(201).json(createdItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to create item' });
  }
});

app.put('/items/:id', async (req, res) => {
  const id = Number(req.params.id);
  const { title, description } = req.body;
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'Invalid item ID' });
  }
  if (!title || typeof title !== 'string') {
    return res.status(400).json({ message: 'Title is required and must be a string' });
  }

  try {
    const updatedItem = await updateItem(id, { title: title.trim(), description: description?.trim() || '' });
    if (!updatedItem) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.json(updatedItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to update item' });
  }
});

app.delete('/items/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: 'Invalid item ID' });
  }

  try {
    const deleted = await deleteItem(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Item not found' });
    }
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Unable to delete item' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
