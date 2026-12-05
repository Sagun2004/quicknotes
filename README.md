

QuickNotes Board
INTERNBOOT Web Development Programme 2026
A sticky notes web app built with React, PHP and MySQL for the INTERNBOOT programme.

Live demo: https://sagun2004.github.io/quicknotes/ (demo mode: GitHub Pages cannot run PHP or MySQL, so notes are saved in the browser. The full PHP + MySQL version runs locally as described below.)
Features

Add, view and delete notes
Color picker for notes
Search notes by title or content
Filter notes by color
Dark mode toggle
Shows note creation date
Mobile friendly

Project Structure
quicknotes/
├── database.sql
├── backend/
│   └── api.php
└── frontend/
    └── src/
        ├── api.js
        ├── App.js
        ├── App.css
        └── components/
            ├── NoteForm.js
            └── NoteCard.js
How to Run

Import database.sql in phpMyAdmin
Copy backend folder to htdocs/quicknotes/
Open frontend folder in terminal and run:

npm install
npm start

Open http://localhost:3000 in browser

Technologies Used

React.js
PHP with PDO
MySQL
Fetch API