const connectController = require("../Controllers/connectController.js");

const client = connectController.client;

exports.getClients = function (req, res) {
    client.query("SELECT * FROM clients", function (err, result) {
        if (err) return console.log(err);

        const clients = result.rows;
        // Передача данных на представление
        res.render("Clients/Clients.hbs", {
            Clients: clients
        });
    });
};

exports.addClient = function (req, res) {
    res.render("../Views/Clients/addClient.hbs");
};

exports.postAddClient = function (req, res) {
    if (!req.body) return res.sendStatus(400);

    const clientname = req.body.clientname;
    const birthyear = req.body.birthyear;
    const address = req.body.address;
    const phonenumber = req.body.phonenumber;

    client.query("INSERT INTO clients (clientname, birthyear, address, phonenumber) VALUES($1, $2, $3, $4)",
        [clientname, birthyear, address, phonenumber],
        function (err, client) {
            if (err) return console.log(err);

            res.redirect("/clients");
        });
};

exports.editClient = function (req, res) {
    const id = req.params.id;
    client.query("SELECT * FROM clients WHERE id=$1", [id],
        function (err, clients) {
            if (err) return console.log(err);

            res.render("../Views/Clients/editClient.hbs", {
                client: clients.rows[0]
            });
        });
};

exports.postEditClient = function (req, res) {

    if (!req.body) return res.sendStatus(400);

    const clientname = req.body.clientname;
    const address = req.body.address;
    const phonenumber = req.body.phonenumber;
    const birthyear = req.body.birthyear;
    const id = req.body.id;

    client.query("UPDATE clients SET clientname=$1, birthyear=$2, address=$3, phonenumber=$4 WHERE id=$5",
        [clientname, birthyear, address, phonenumber, id], function (err, client) {
            if (err) return console.log(err);

            res.redirect("/clients");
        });
};