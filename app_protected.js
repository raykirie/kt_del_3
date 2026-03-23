const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const csrf = require('csurf');

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const csrfProtection = csrf({ cookie: true });

app.set('view engine', 'ejs');

// Fake DB
let user = {
  id: 1,
  email: 'user@example.com'
};

app.get('/', csrfProtection, (req, res) => {
  res.render('profile', { 
    email: user.email,
    csrfToken: req.csrfToken()
  });
});

app.post('/update-email', csrfProtection, (req, res) => {
  user.email = req.body.email;
  res.redirect('/');
});

app.listen(3000, () => console.log('Protected app on http://localhost:3000'));
