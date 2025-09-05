const db = require("../models");
const Cancion = db.cancion;
const Op = db.Sequelize.Op;

exports.findByPk = (req, res) => {
    const id = req.params.id;

    Cancion.findByPk(id)
        .then(data => {
            res.send(data);
        }).catch(err => {
            res.status(500).send({
                message: "Something happened finding the id: " + id
            });
        });
        
};

exports.findByName = (req, res) => {
    const nombre = req.params.nombre;

    Cancion.findOne({ where: { nombre: nombre } })
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `No se encontró canción con nombre=${nombre}`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error buscando la canción con nombre=" + nombre
            });
        });
};



exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    var condition = nombre ? { nombre: { [Op.iLike]: `%${nombre}%` } } : null;

    Cancion.findAll({where: condition})
        .then(data => {
            res.send(data);
        }).catch(err => {
            res.status(500).send({
                message: err.message || "Something bad happened, it seems it was a server mistake jaja."
            });
        });
}

exports.create = (req, res) => {
    if (!req.body.nombre) {
        res.status(400).send({
            message: "Content can not be empty! You have to fill all the fields."
        });
        return;
    };

    const cancion = {
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        artista: req.body.artista,
        duracion: req.body.duracion,
        extension: req.body.extension,
        album: req.body.album,
        year: req.body.year
    };

    Cancion.create(cancion)
        .then(data => {
            res.send(data);
        }).catch(err => {
            res.status(500).send({
                message: err.message || "Something bad happened while creating this man."
            });
        });
};

exports.update = (req,res) => {
    const id = req.params.id;

    Cancion.update (req.body, {
        where: { id: id }
    }).then(num => {
        if (num == 1) {
            res.send({
                message: "The song was updated."
            });
        } else {
            res.send({
                message: `Cannot update the song with id=${id}. Maybe the song is not in Spotify's database`
            });
        }
    }).catch(err => {
        res.status(500).send({
            message: "Error updating Objeto with id=" + id
        });
    });
};

exports.delete = (req, res) => {
    const id = req.params.id;

    Cancion.destroy({
        where: {id:id}
    }).then(num => {
        if (num == 1) {
            res.send({
                message: "The song was deleted successfully!"
            });
        } else {
            res.send({
                message: `Cannot delete the song with id=${id}. Does the song exist?`
            });
        }
    }).catch(err => {
        res.status(500).send({
            message: "Could not delete the song with id=" + id
        });
    });
};
