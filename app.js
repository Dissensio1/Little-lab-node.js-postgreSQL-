const express = require("express");
const app = express();
const urlencodedParser = express.urlencoded({ extended: false });

const { Client } = require("pg");

app.set("view engine", "hbs");


app.get("/", function (req, res) {
    res.render("Index");
});

app.get("/about", function (req, res) {
    res.render("About");
});

app.get("/clothes/addClothes", function (req, res) {
    res.render("addClothes");
});

app.get("/clothes", async function (req, res) {
    client.query("SELECT * FROM clothes", function (err, result) {
        if (err) return console.log(err);
        const clothes = result.rows;
        res.render("Clothes", { Clothes: clothes });
    });
});

app.get("/clothes/editClothe/:id", async function (req, res) {
    const id = req.params.id;
    client.query("SELECT * FROM clothes WHERE id=$1", [id], function (err, clothes) {
        if (err) return console.log(err);
        res.render("editClothe", { Clothe: clothes.rows[0] });
    });
});

app.get("/clothes", function (req, res) {
    // Основа SQL-запроса для таблицы Tovars
    let query = "SELECT * FROM clothes";
    let filters = []; // Фильтрация по полю
    let params = [];  // Параметры SQL-запроса

    let clothetype = req.query.clothetype;
    //---------------------------------------------------
    if (clothetype) {   // Если запрос содержит параметра clothetype
        filters.push("clothetype = $"); // Условие фильтрации
        params.push(clothetype);    // Параметр SQL-запроса
    }

    //---------------------------------------------------
    // Формирование параметрического SQL-запроса
    if (clothetype != "" & filters.length) {
        query += " WHERE " + filters.join(" AND ");
    }

    //-----------------------------------------------------------------------
    // Запрос списка товаров
    client.query(query, params, function (err, result) {
        if (err) return console.log(err);  // Запрос списка типов устройств

        // Запрос списка типов устройств 
        const clothes = result.rows;
        res.render("Clothes", { Clothes: clothes });
    });
});

app.post("/clothes/postAddClothes", urlencodedParser, function (req, res) {

    if (!req.body) return res.sendStatus(400);

    const clothetype = req.body.clothetype;
    const accessorytype = req.body.accessorytype;
    const collection = req.body.collection;
    const itemsize = req.body.itemsize;
    const fittype = req.body.fittype;
    const itemname = req.body.itemname;
    const images = req.body.images;
    const price = req.body.price;
    const instock = req.body.instock;
    const description = req.body.description;

    client.query("INSERT INTO clothes (clothetype, accessorytype, collection, itemsize, fittype, itemname, images, price, instock, description) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)",
        [clothetype, accessorytype, collection, itemsize, fittype, itemname, images, price, instock, description], function (err, data) {
            if (err) return console.log(err);
            res.redirect("/clothes");
        });
});

app.post("/clothes/postEditClothe", urlencodedParser, function (req, res) {

    if (!req.body) return res.sendStatus(400);

    const id = req.body.id;
    const clothetype = req.body.clothetype;
    const accessorytype = req.body.accessorytype;
    const collection = req.body.collection;
    const itemsize = req.body.itemsize;
    const fittype = req.body.fittype;
    const itemname = req.body.itemname;
    const images = req.body.images;
    const price = req.body.price;
    const instock = req.body.instock;
    const description = req.body.description;

    client.query("UPDATE clothes SET clothetype=$1, accessorytype=$2, collection=$3, itemsize=$4, fittype=$5, itemname=$6, images=$7, price=$8, instock=$9, description=$10 WHERE id=$11",
        [clothetype, accessorytype, collection, itemsize, fittype, itemname, images, price, instock, description, id], function (err, data) {
            if (err) return console.log(err);

            res.redirect("/clothes");
        });
});

app.post("/clothes/deleteClothe/:id", function (req, res) {
    const id = req.params.id;
    client.query("DELETE FROM clothes WHERE id=$1", [id],
        function (err, data) {
            if (err) return console.log(err);
            res.redirect("/clothes");
        });
});

const client = new Client({
    user: "bebrik",
    host: "localhost",
    database: "Mech",
    password: "bebrabebra",
    port: "5432"
});
client.connect();

app.listen(3000, function () {
    console.log("Server is ready to Connect...");
});