const express = require('express');
const app = express();
const port = 3000; 

app.use(express.json());

let books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee' }
];

app.get('/books', (req, res) => {
  res.status(200).json(books); 
});

app.post('/books', (req, res) => {

  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ message: 'Title and author are required.' }); 
  }

  const newBook = {
    id: Date.now(), 
    title: title,
    author: author
  };
 
  books.push(newBook);

  res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const { title, author } = req.body;

  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found.' });
  }

  if (!title || !author) {
    return res.status(400).json({ message: 'Title and author are required.' }); 
  }


  books[bookIndex].title = title;
  books[bookIndex].author = author;

  res.status(200).json(books[bookIndex]); 
});

app.delete('/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id);
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found.' });
  }

  books.splice(bookIndex, 1);
  res.status(200).json({ message: 'Book deleted successfully.' }); 
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`); 
});