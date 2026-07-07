import express from 'express'
import { engine } from 'express-handlebars';

const app = express();
const port = 3000;

//SETUP EXPRESS HANDLEBARS
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: 'src/views/layouts',
    partialsDir: 'src/views/partials'
}));

//view setup engine
app.set("view engine", "hbs");
app.set('views','./src/views')

//module
app.use('/assets', express.static('./src/assets'))

app.get("/", (req, res) => {
  res.render('home');
});

app.get("/contact", (req, res) => {
  res.render('contact');
});

app.get("/my-project", (req, res) => {
  res.render('my-project');
});

// Run Server
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});