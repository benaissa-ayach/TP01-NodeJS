const http = require("http");

const students = [
  { id: 1, nom: "Alami", prenom: "Sara", filiere: "DEV" },
  { id: 2, nom: "Benali", prenom: "Youssef", filiere: "DEV" },
  { id: 3, nom: "Idrissi", prenom: "Lina", filiere: "DEV" },
  { id: 4, nom: "Alaoui", prenom: "Omar", filiere: "DEV" },
  { id: 5, nom: "Tazi", prenom: "Salma", filiere: "DEV" },
];

const server = http.createServer((req, res) => {
  const paths = ["/", "/students", "/about", "/health"];
  if (!paths.includes(req.url)) {
    res.statusCode = 404;
    return res.end("Page introuvable");
  }
  if (req.method !== "GET") {
    res.statusCode = 405;
    res.setHeader("Allow", "GET");
    return res.end("Methode non autorisee");
  }
  if (req.url === "/") return res.end("Bienvenue sur Student API");
  if (req.url === "/about")
    return res.end("Student API : gestion des etudiants");
  res.setHeader("Content-Type", "application/json");
  if (req.url === "/students") return res.end(JSON.stringify(students));
  return res.end(JSON.stringify({ status: "OK", service: "Student API" }));
});

const PORT = Number(process.env.PORT || 3000);
server.listen(PORT, () => console.log(`Student API : ${PORT}`));
