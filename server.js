const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;


// Serve static files from /public
app.use(express.static(path.join(__dirname, 'public')));


// API endpoint
app.get('/api/whoami', (req, res) => {
// IP address: prefer x-forwarded-for (when behind proxies like Heroku)
const ip = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();


// Language from Accept-Language header (take first entry)
const langHeader = req.headers['accept-language'] || '';
const language = langHeader.split(',')[0];


// Software from User-Agent header (return full string)
const software = req.headers['user-agent'] || '';


res.json({
ipaddress: ip,
language: language,
software: software
});
});


// Fallback: serve index.html for other routes (SPA friendly)
app.get('*', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


app.listen(port, () => {
console.log(`Server running on port ${port}`);
});