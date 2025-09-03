const express  = require('express');
const fs =  require('fs');
const path = require('path');


const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies from incoming requests

app.use(express.json());

// Define the path to our notes data file 
const notesPath = path.join(__dirname, "notes.json");


// A helper function to read notes from the JSON File 
const readNotesFromFile = () => {
    try {
        const notesData = fs.readFileSync(notesPath, "utf8");
        return JSON.parse(notesData);
    } catch (error) {
        // IF the file doesn't exist or empty, return an empty array
        return [];
    }
}

// A helper function to write to the JSON file 
const writeNotesToFile = (notes) => {
    fs.writeFileSync(notesPath, JSON.stringify(notes, null, 2), "utf8");
}


// POST /notes - create a new note
app.post("/notes", (req, res)=>{
    const notes = readNotesFromFile();
    const newNote = {
        id : Date.now().toString(), // Unique ID based on timestamp
        title: req.body.title,
        content: req.body.content,
    }
    notes.push(newNote);
    writeNotesToFile(notes);
    res.status(201).json(newNote);

})

// Get /notes - Get all notes
app.get("/notes", (req, res)=>{
    const notes = readNotesFromFile()
    res.json(notes);
});

// GEt /notes/:id - Get a single note
app.get("/notes/:id", (req, res)=>{
    const notes = readNotesFromFile();
    const note = notes.find(n => n.id === req.params.id);

    if(note){
        res.json(note);
    } else {
        res.status(404).json({ message: "Note not found" });
    }
    console.log(req.params.id)

})

// PUT /notes/:id - Update a note
app.put("/notes/:id", (req, res)=>{
    const notes = readNotesFromFile();
    const noteIndex = notes.findIndex(n => n.id === req.params.id);

    if(noteIndex !== -1){
        const updatedNote = {
            id: req.params.id,
            title: req.body.title,
            content: req.body.content,
        };
        notes[noteIndex] = updatedNote;
        writeNotesToFile(notes);
        res.json(updatedNote);
    } else {
        res.status(404).json({ message: "Note not found" });
    }
})

// DELETE /notes/:id - Delete a note
app.delete('/notes/:id', (req, res) => {
    let notes = readNotesFromFile();
    const originalLength = notes.length;
    notes = notes.filter(n => n.id !== req.params.id);

    if (notes.length < originalLength) {
        writeNotesToFile(notes);
        res.status(204).send(); // 204 No Content
    } else {
        res.status(404).json({ message: 'Note not found' });
    }
});

// Start the server
app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
})