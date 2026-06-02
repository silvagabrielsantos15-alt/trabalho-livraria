const express = require("express");
const router = express.Router();

const { obterLivros, incluir, excluir } = require("../modelo/livro-dao");

router.get("/", async function (req, res) {
  const livros = await obterLivros();
  res.json(livros);
});

router.post("/", async function (req, res) {
  await incluir(req.body);
  res.json({ status: "ok" });
});

router.delete("/:id", async function (req, res) {
  await excluir(req.params.id);
  res.json({ status: "ok" });
});

module.exports = router;
