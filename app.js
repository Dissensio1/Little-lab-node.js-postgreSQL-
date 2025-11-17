const express = require("express");
const app = express();
const urlencodedParser = express.urlencoded({ extended: false });

const { Client } = require("pg");
require('dotenv').config();
const hbs = require('hbs');

hbs.registerHelper('eq', function(a, b) {
    return a === b;
});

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

app.get("/clothes/editClothe/:id", async function (req, res) {
    const id = req.params.id;
    client.query("SELECT * FROM clothes WHERE id=$1", [id], function (err, clothes) {
        if (err) return console.log(err);
        res.render("editClothe", { Clothe: clothes.rows[0] });
    });
});

app.get("/clothes", async function (req, res) {
    try {
        let query = "SELECT * FROM clothes";
        let filters = [];
        let params = [];
        let paramIndex = 1;

        const { clothetype, itemsize } = req.query;
        
        // Обработка фильтрации по типу одежды
        if (clothetype && clothetype !== "0" && clothetype !== "") {
            filters.push(`clothetype = $${paramIndex}`);
            params.push(clothetype);
            paramIndex++;
        }

        if (itemsize && itemsize !== "0" && itemsize !== "") {
            filters.push(`itemsize = $${paramIndex}`);
            params.push(itemsize);
            paramIndex++;
        }

        // Формирование WHERE части запроса
        if (filters.length > 0) {
            query += " WHERE " + filters.join(" AND ");
        }

        const result = await client.query(query, params);
        const clothes = result.rows;

        // Получаем уникальные типы одежды для селекта
        const typesResult = await client.query("SELECT DISTINCT clothetype FROM clothes");
        const clothetypes = typesResult.rows.map(row => row.clothetype);

        // Получаем уникальные размеры одежды для селекта
        const sizesResult = await client.query("SELECT DISTINCT itemsize FROM clothes ORDER BY itemsize");
        const sizes = sizesResult.rows.map(row => row.itemsize);

        // Передаем данные в шаблон
        res.render("Clothes", { 
            Clothes: clothes,
            Clothetypes: clothetypes,
            Sizes: sizes,
            selectedType: clothetype || "0",
            selectedSize: itemsize || "0"
        });
    } catch (err) {
        console.log(err);
        res.status(500).send('Ошибка сервера');
    }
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
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});
client.connect();

app.listen(3000, function () {
    console.log("Server is ready to Connect...");
});