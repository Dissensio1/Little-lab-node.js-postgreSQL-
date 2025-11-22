const connectController = require("../Controllers/connectController.js");
const client = connectController.client;
let cart = connectController.cart;

exports.getClothes = async function (req, res) {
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

        let cartlength = cart.length;

        // Передаем данные в шаблон
        res.render("Clothes/Clothes.hbs", {
            Clothes: clothes,
            Clothetypes: clothetypes,
            Sizes: sizes,
            selectedType: clothetype || "0",
            selectedSize: itemsize || "0",
            Cartlength: cartlength
        });
    } catch (err) {
        console.log(err);
        res.status(500).send('Ошибка сервера');
    }
};

exports.addClothe = function (req, res) {
    res.render("Clothes/addClothes.hbs");
};

exports.postAddClothe = function (req, res) {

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
};

exports.editClothe = async function (req, res) {
    const id = req.params.id;
    client.query("SELECT * FROM clothes WHERE id=$1", [id], function (err, clothes) {
        if (err) return console.log(err);
        res.render("Clothes/editClothe.hbs", { Clothe: clothes.rows[0] });
    });
};

exports.postEditClothe = function (req, res) {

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
};

exports.deleteClothe = function (req, res) {
    const id = req.params.id;
    client.query("DELETE FROM clothes WHERE id=$1", [id],
        function (err, data) {
            if (err) return console.log(err);
            res.redirect("/clothes");
        });
};