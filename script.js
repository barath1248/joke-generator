function getJoke() {
  const jokeBox = document.getElementById("joke");

  fetch("https://official-joke-api.appspot.com/random_joke")
    .then((res) => res.json())
    .then((data) => {
      const fullJoke = `${data.setup} — ${data.punchline}`;
      jokeBox.innerText = fullJoke;

      // Save to backend
    //  saveJoke(data.setup, data.punchline);
    })
    .catch((error) => {
      console.error("Error fetching joke:", error);
      jokeBox.innerText = "Failed to fetch a joke. Please try again!";
    });
}


/*
// Function to send joke to your Express backend (MySQL2)
function saveJoke(setup, punchline) {
  fetch("http://localhost:3000/jokes", {
    method: "POST",
    headers: {"Content-Type": "application/json" },
    body: JSON.stringify({ setup, punchline }),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log("Joke saved:", data);
    })
    .catch((error) => {
      console.error("Error saving joke:", error);
    });
}

*/

//app.js in backend

/*const express = require('express');
const cors = require('cors');
const mysql= require('mysql2');

const app= express();
app.use(cors());
app.use(express.json());


const db= mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'give your db password',
    database: 'use your databse name'
});
db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Connected to the MySQL database');
});





app.post('/jokes', async (req, res) => {
    const { setup, punchline } = req.body;
    db.query(
        'INSERT INTO jokesData (AllJokes, punchline) VALUES (?, ?)',
        [setup, punchline],
        (err, result) => {
            if (err) {
                console.error('Error saving joke:', err);
                return res.status(500).json({ message: 'Error saving joke' });
            }
            res.status(201).json({ message: 'Joke saved successfully' });
        }
    );
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
*/