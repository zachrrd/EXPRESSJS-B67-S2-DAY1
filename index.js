import express from "express";
import { engine } from "express-handlebars";
import session from "express-session";

// Import semua fungsi dari controller
import { 
  getProjects, 
  addProject, 
  getProjectDetail, 
  getEditProject, 
  updateProject, 
  deleteProject 
} from './src/assets/script/projects.js';

const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'secret key',
  resave: false,
  saveUninitialized: true
}));

app.use((req, res, next) =>{
  res.locals.flashMessage = req.session.flash;
  delete req.session.flash;
  next();
});

// Setup View Engine
app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: "src/views/layouts",
    partialsDir: "src/views/partials",
  })
);
app.set("view engine", "hbs");
app.set("views", "./src/views");
app.use("/assets", express.static("./src/assets"));

// ==========================================
// ROUTES
// ==========================================

// Halaman Statis
app.get("/", (req, res) => res.render("home"));
app.get("/contact", (req, res) => res.render("contact"));

// Halaman CRUD Project
app.get('/my-project', getProjects); // Menampilkan daftar

app.get("/project/add", (req, res) => res.render("add-project")); // Halaman form tambah
app.post("/project/add", addProject); // Proses tambah data

app.get("/project/:id", getProjectDetail); // Halaman detail

app.get("/project/edit/:id", getEditProject); // Halaman form edit
app.post("/project/edit/:id", updateProject); // Proses edit data

app.post("/project/delete/:id", deleteProject); // Proses hapus data

// ==========================================
// START SERVER
// ==========================================
app.listen(port, () => {
  console.log(`Server nyala di port ${port}`);
});