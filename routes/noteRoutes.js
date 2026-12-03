const express = require('express');
const Note = require('../models/Note');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');
const appEvents = require('../utils/eventLogger');

const router = express.Router();

// POST /api/notes - Create a new note
router.post('/', verifyToken, async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const note = await Note.create({
      title,
      content,
      owner: req.user.id,
    });

    appEvents.emit('noteCreated', note);

    // Exact response format matching Page 3 screenshot
    return res.status(201).json({
      _id: note._id,
      title: note.title,
      content: note.content,
      owner: note.owner,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt,
    });
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/notes - Get all notes of logged-in user
router.get('/', verifyToken, async (req, res) => {
  try {
    const notes = await Note.find({ owner: req.user.id }).select('-__v');
    // Exact array response matching Page 4 screenshot
    return res.status(200).json(notes);
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// PUT /api/notes/:id - Update a note
router.put('/:id', verifyToken, async (req, res) => {
  try {
    const note = await Note.findOneAndUpdate(
      { _id: req.params.id, owner: req.user.id },
      { title: req.body.title, content: req.body.content },
      { new: true }
    ).select('-__v');

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    return res.status(200).json(note);
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// DELETE /api/notes/:id - Delete a note
router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }
    return res.status(200).json({ message: 'Note deleted' });
  } catch (error) {
    return res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /api/notes/admin/all - RBAC example route (admin only)
router.get('/admin/all', verifyToken, authorizeRoles('admin'), async (req, res) => {
  const allNotes = await Note.find().select('-__v');
  return res.status(200).json(allNotes);
});

module.exports = router;