import express from "express";
import { engine } from "express-handlebars";

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.engine(
  "hbs",
  engine({
    extname: ".hbs",
    defaultLayout: "main",
    layoutsDir: "src/views/layouts",
    partialsDir: "src/views/partials",
  }),
);

app.set("view engine", "hbs");
app.set("views", "./src/views");
app.use("/assets", express.static("./src/assets"));

// Data dummy
let projects = [
  {
    id: 1,
    title: "Web Penjualan Foto",
    description:
      "Platform jual-beli karya fotografi dengan sistem role untuk admin dan pembeli.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80",
    technologies: ["Laravel", "PHP", "MySQL"],
  },
  {
    id: 2,
    title: "Blessing Laptop",
    description:
      "Aplikasi mobile buat manajemen peminjaman alat lab sekolah biar operasional jauh lebih simpel.",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80",
    technologies: ["Android Studio", "Firebase", "Kotlin"],
  },
  {
    id: 3,
    title: "Interactive Dashboard UI",
    description:
      "Eksplorasi layout dashboard admin. Fokus pada penataan data yang kompleks agar tetap terlihat rapi, memiliki whitespace yang lega, dan tidak membingungkan.",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&q=80",
    technologies: ["Figma", "Wireframing"],
  },
];

const simulateDB = () => new Promise((resolve) => setTimeout(resolve, 50));

app.get("/", async (req, res) => {
  try {
    await simulateDB();
    res.render("home");
  } catch (error) {
    res.status(500).send("Server Error");
  }
});

app.get("/contact", async (req, res) => {
  try {
    await simulateDB();
    res.render("contact");
  } catch (error) {
    res.status(500).send("Server Error");
  }
});

app.get("/my-project", async (req, res) => {
  try {
    await simulateDB();
    res.render("my-project", { projects });
  } catch (error) {
    res.status(500).send("Server Error");
  }
});

app.get("/project/add", async (req, res) => {
  try {
    await simulateDB();
    res.render("add-project");
  } catch (error) {
    res.status(500).send("Server Error");
  }
});

app.post("/project/add", async (req, res) => {
  try {
    await simulateDB();
    const { title, description, image, technologies } = req.body;
    const newId =
      projects.length > 0 ? projects[projects.length - 1].id + 1 : 1;

    // Ubah string jadi array
    const techArray = technologies
      ? technologies.split(",").map((t) => t.trim())
      : [];

    projects.push({
      id: newId,
      title,
      description,
      image,
      technologies: techArray,
    });
    res.redirect("/my-project");
  } catch (error) {
    res.status(500).send("Gagal nyimpen project");
  }
});

app.get("/project/:id", async (req, res) => {
  try {
    await simulateDB();
    const { id } = req.params;
    const project = projects.find((p) => p.id === parseInt(id));

    if (!project) return res.send("Project nggak ketemu");
    res.render("project-detail", { project });
  } catch (error) {
    res.status(500).send("Server Error");
  }
});

app.get("/project/edit/:id", async (req, res) => {
  try {
    await simulateDB();
    const { id } = req.params;
    const project = projects.find((p) => p.id === parseInt(id));

    if (!project) return res.send("Project nggak ketemu");

    // Menggabungkan array jadi string lagi biar bisa ditampilin di kolom input
    const projectForEdit = {
      ...project,
      technologies: project.technologies.join(", "),
    };

    res.render("edit-project", { project: projectForEdit });
  } catch (error) {
    res.status(500).send("Server Error");
  }
});

app.post("/project/edit/:id", async (req, res) => {
  try {
    await simulateDB();
    const { id } = req.params;
    const { title, description, image, technologies } = req.body;

    const index = projects.findIndex((p) => p.id === parseInt(id));
    if (index !== -1) {
      const techArray = technologies
        ? technologies.split(",").map((t) => t.trim())
        : [];
      projects[index] = {
        ...projects[index],
        title,
        description,
        image,
        technologies: techArray,
      };
    }
    res.redirect("/my-project");
  } catch (error) {
    res.status(500).send("Gagal update project");
  }
});

app.post("/project/delete/:id", async (req, res) => {
  try {
    await simulateDB();
    const { id } = req.params;

    projects = projects.filter((p) => p.id !== parseInt(id));
    projects = projects.map((project, index) => ({
      ...project,
      id: index + 1,
    }));

    res.redirect("/my-project");
  } catch (error) {
    res.status(500).send("Gagal hapus project");
  }
});

app.listen(port, () => {
  console.log(`Server nyala di port ${port}`);
});
