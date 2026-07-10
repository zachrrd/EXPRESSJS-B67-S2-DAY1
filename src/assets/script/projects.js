import { db } from "../../../config/database.js";

// READ - Menampilkan semua project
export async function getProjects(req, res) {
  try {
    const query = "SELECT * FROM projects ORDER BY id DESC";
    const result = await db.query(query);

    res.render("my-project", { projects: result.rows });
  } catch (error) {
    console.error(error);
    req.session.flash = {
      type: "danger",
      message: "Gagal mengambil data dari database!",
    };
    // Jika gagal ambil data, lempar ke halaman home
    res.redirect("/");
  }
}

// CREATE - Menyimpan project baru
export async function addProject(req, res) {
  try {
    const { title, description } = req.body;

    // VALIDASI SERVER-SIDE
    if (!title || title.trim() === "" || !description || description.trim() === "") {
      req.session.flash = {
        type: "danger",
        message: "Judul dan deskripsi tidak boleh kosong!",
      };
      return res.redirect("/project/add");
    }

    const user_id = 1; // Hardcode sementara

    const idResult = await db.query("SELECT COALESCE(MAX(id), 0) + 1 AS new_id FROM projects");
    const newId = idResult.rows[0].new_id;

    const query = "INSERT INTO projects (id, user_id, title, description) VALUES ($1, $2, $3, $4)";
    await db.query(query, [newId, user_id, title, description]);

    req.session.flash = {
      type: "success",
      message: "Data berhasil ditambahkan!",
    };
    res.redirect("/my-project");
  } catch (error) {
    console.error(error);
    
    // 2. ERROR HANDLING
    req.session.flash = {
      type: "danger",
      message: "Gagal menyimpan data baru!",
    };
    res.redirect("/my-project");
  }
}

// READ - Menampilkan detail satu project
export async function getProjectDetail(req, res) {
  try {
    const { id } = req.params;
    const query = "SELECT * FROM projects WHERE id = $1";
    const result = await db.query(query, [id]);

    if (result.rows.length === 0) {
      req.session.flash = { type: "danger", message: "Data tidak ditemukan!" };
      return res.redirect("/my-project");
    }

    res.render("project-detail", { project: result.rows[0] });
  } catch (error) {
    console.error(error);
    req.session.flash = { type: "danger", message: "Server Error saat memuat detail!" };
    res.redirect("/my-project");
  }
}

// READ - Menampilkan halaman form edit dengan data sebelumnya
export async function getEditProject(req, res) {
  try {
    const { id } = req.params;
    const query = "SELECT * FROM projects WHERE id = $1";
    const result = await db.query(query, [id]);

    if (result.rows.length === 0) {
      req.session.flash = { type: "danger", message: "Data tidak ditemukan!" };
      return res.redirect("/my-project");
    }
    
    res.render("edit-project", { project: result.rows[0] });
  } catch (error) {
    console.error(error);
    req.session.flash = { type: "danger", message: "Server Error saat memuat halaman edit!" };
    res.redirect("/my-project");
  }
}

// UPDATE - Menyimpan perubahan project
export async function updateProject(req, res) {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    // VALIDASI SERVER-SIDE
    if (!title || title.trim() === "" || !description || description.trim() === "") {
      req.session.flash = {
        type: "danger",
        message: "Judul dan deskripsi tidak boleh kosong!",
      };
      return res.redirect(`/project/edit/${id}`);
    }

    const query = "UPDATE projects SET title = $1, description = $2 WHERE id = $3";
    await db.query(query, [title, description, id]);

    req.session.flash = {
      type: "success",
      message: "Data berhasil diedit!",
    };
    res.redirect("/my-project");
  } catch (error) {
    console.error(error);
    req.session.flash = {
      type: "danger",
      message: "Gagal memperbarui data!",
    };
    res.redirect("/my-project");
  }
}

// DELETE - Menghapus project
export async function deleteProject(req, res) {
  try {
    const { id } = req.params;
    const query = "DELETE FROM projects WHERE id = $1";
    await db.query(query, [id]);

    req.session.flash = {
      type: "success",
      message: "Projek berhasil dihapus!",
    };
    res.redirect("/my-project");
  } catch (error) {
    console.error(error);
    req.session.flash = {
      type: "danger",
      message: "Data gagal dihapus!",
    };
    res.redirect("/my-project");
  }
}