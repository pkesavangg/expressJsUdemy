const express = require('express');
const bodyParser = require('body-parser');
const http = require('http');
const fs = require('fs');
const path = require('path');
const fortunesPath = path.join(__dirname, 'data', 'fortunes.json');
const app = express();
const fortunes = require('./data/fortunes');

app.get('/', (req, res) => {
    res.send('Hello World');
});

// Use bodyParser to parse the request body into 
// a JSON object
app.use(bodyParser.json());

app.get('/fortunes', (req, res) => {
    res.json(readFortunesFromFile());
});

app.get('/fortunes/random', (req, res) => {
    const randomIndex = Math.floor(Math.random() * readFortunesFromFile().length);
    res.json(fortunes[randomIndex]);
});

app.get('/fortunes/:id', (req, res) => {
    const fortune = readFortunesFromFile().find(fortune => fortune.id === parseInt(req.params.id));
    if (!fortune) {
        return res.status(404).json({ error: 'Fortune not found' });
    }
    res.json(fortune);  
});

// Post a new fortune
app.post('/fortunes', (req, res) => {
    // Use bodyParser to parse the request body into 
    // a JSON object
    
    const { fortune, lucky_number, spirit_animal } = req.body;
    const newFortune = {
        id: fortunes.length + 1,
        fortune,
        lucky_number,
        spirit_animal
    };
    const fortuneData =  readFortunesFromFile()
    fortuneData.push(newFortune);
    saveFortunesToFile(fortuneData)
    res.json(newFortune);
});

// Update a fortune
app.put('/fortunes/:id', (req, res) => {
    const { fortune, lucky_number, spirit_animal } = req.body;
    const fortuneData =  readFortunesFromFile()
    const updatedFortune = fortuneData.find(fortune => fortune.id === parseInt(req.params.id));
    if (!updatedFortune) {
        return res.status(404).json({ error: 'Fortune not found' });
    }
    updatedFortune.fortune = fortune;
    updatedFortune.lucky_number = lucky_number;
    updatedFortune.spirit_animal = spirit_animal;
    saveFortunesToFile(fortuneData)
    res.json(updatedFortune);
});

// Delete a fortune
app.delete('/fortunes/:id', (req, res) => {
    const fortuneData = readFortunesFromFile()
    const fortune = fortuneData.find(fortune => fortune.id === parseInt(req.params.id));
    if (!fortune) {
        return res.status(404).json({ error: 'Fortune not found' });
    }
    const updatedFortune = fortuneData.filter(fortune => fortune.id !== parseInt(req.params.id));
    saveFortunesToFile(updatedFortune)
    res.json({ message: 'Fortune deleted successfully' });
});


// Common Function to save fortunes to file
const saveFortunesToFile = (fortunes) => {
    fs.writeFile(fortunesPath, JSON.stringify(fortunes), (err) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: 'Failed to save fortunes' });
        }
    });
};

// Common Function to read fortunes from file
// const fortunesPath = './fortunes.json';

const readFortunesFromFile = () => {
  try {
    const data = fs.readFileSync(fortunesPath, 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading fortunes file:", err);
    return [];
  }
};


module.exports = app;