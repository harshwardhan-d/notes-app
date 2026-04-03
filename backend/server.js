const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()

app.use(cors())
app.use(express.json())

// connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected!'))
  .catch(err => console.log(err))

// Note model
const Note = mongoose.model('Note', {
  content: String,
  createdAt: { type: Date, default: Date.now }
})

// GET - get all notes
app.get('/notes', async (req, res) => {
  const notes = await Note.find()
  res.json(notes)
})

// POST - add new note
app.post('/notes', async (req, res) => {
  const note = new Note({ content: req.body.content })
  await note.save()
  res.json(note)
})

// DELETE - delete a note
app.delete('/notes/:id', async (req, res) => {
  await Note.findByIdAndDelete(req.params.id)
  res.json({ message: 'Note deleted!' })
})

// start server
app.listen(5000, () => console.log('Server running on port 5000'))