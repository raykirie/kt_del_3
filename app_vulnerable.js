const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set('view engine', 'ejs');

// Fake DB
let user = {
  id: 1,
  email: 'user@example.com'
};

app.get('/', (req, res) => {
  res.render('profile', { email: user.email });
});

// VULNERABLE 
app.post('/update-email', (req, res) => {
  user.email = req.body.email;
  res.redirect('/');
});

app.listen(3000, () => console.log('Vulnerable app on http://localhost:3000'));
