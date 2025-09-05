module.exports = app => {
    const cancion = require("../controllers/cancion.controller.js");
    var router = require("express").Router();

    router.post("/create", cancion.create);
    router.put("/update/:id", cancion.update); 
    router.get("/getAll", cancion.findAll);
    router.get("/getOne/:nombre", cancion.findByName);
    router.delete("/delete/:id", cancion.delete);

    app.use("/api/song", router);
};