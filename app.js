const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use('/categories', require('./routes/category'));
app.use('/products', require('./routes/product'));

app.get('/', (req, res) => {
  res.redirect('/categories');
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});