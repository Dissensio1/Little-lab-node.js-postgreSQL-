const express = require("express");
const app = express();
const urlencodedParser = express.urlencoded({ extended: false });

app.set("view engine", "hbs");

require('dotenv').config();
const hbs = require('hbs');

hbs.registerHelper('eq', function (a, b) {
    return a === b;
});

const homeRouter = require("./Routes/homeRouter.js");
const clothesRouter = require("./Routes/clothesRouter.js");
const clientRouter = require("./Routes/clientRouter.js");
const salesRouter = require("./Routes/salesRouter.js");

app.use("/clothes", urlencodedParser, clothesRouter);
app.use("/clients", urlencodedParser, clientRouter);
app.use("/sales", urlencodedParser, salesRouter);
app.use("/", homeRouter);

//========================================================
app.use(function (req, res, next) {
    res.status(404).send("Not Found")
});

console.log("Server is ready to Connect...!")
app.listen(3000);


// app.set("view engine", "hbs");

// app.get("/", function (req, res) {
//     res.render("Index");
// });

// app.get("/about", function (req, res) {
//     res.render("About");
// });

// app.get("/clothes/addClothes", function (req, res) {
//     res.render("addClothes");
// });

// app.get("/clothes/editClothe/:id", async function (req, res) {
//     const id = req.params.id;
//     client.query("SELECT * FROM clothes WHERE id=$1", [id], function (err, clothes) {
//         if (err) return console.log(err);
//         res.render("editClothe", { Clothe: clothes.rows[0] });
//     });
// });

// app.get("/clothes", async function (req, res) {
//     try {
//         let query = "SELECT * FROM clothes";
//         let filters = [];
//         let params = [];
//         let paramIndex = 1;

//         const { clothetype, itemsize } = req.query;

//         // Обработка фильтрации по типу одежды
//         if (clothetype && clothetype !== "0" && clothetype !== "") {
//             filters.push(`clothetype = $${paramIndex}`);
//             params.push(clothetype);
//             paramIndex++;
//         }

//         if (itemsize && itemsize !== "0" && itemsize !== "") {
//             filters.push(`itemsize = $${paramIndex}`);
//             params.push(itemsize);
//             paramIndex++;
//         }

//         // Формирование WHERE части запроса
//         if (filters.length > 0) {
//             query += " WHERE " + filters.join(" AND ");
//         }

//         const result = await client.query(query, params);
//         const clothes = result.rows;

//         // Получаем уникальные типы одежды для селекта
//         const typesResult = await client.query("SELECT DISTINCT clothetype FROM clothes");
//         const clothetypes = typesResult.rows.map(row => row.clothetype);

//         // Получаем уникальные размеры одежды для селекта
//         const sizesResult = await client.query("SELECT DISTINCT itemsize FROM clothes ORDER BY itemsize");
//         const sizes = sizesResult.rows.map(row => row.itemsize);

//         let cartlength = cart.length;

//         // Передаем данные в шаблон
//         res.render("Clothes", {
//             Clothes: clothes,
//             Clothetypes: clothetypes,
//             Sizes: sizes,
//             selectedType: clothetype || "0",
//             selectedSize: itemsize || "0",
//             Cartlength: cartlength
//         });
//     } catch (err) {
//         console.log(err);
//         res.status(500).send('Ошибка сервера');
//     }
// });

// app.get("/clients", function (req, res) {
//     client.query("SELECT * FROM clients", function (err, result) {
//         if (err) return console.log(err);

//         const clients = result.rows;
//         // Передача данных на представление
//         res.render("Clients.hbs", {
//             Clients: clients
//         });
//     });
// });

// app.get("/clients/addClient", function (req, res) {
//     res.render("addClient.hbs");
// });

// app.get("/clients/editClient/:id", function (req, res) {
//     const id = req.params.id;
//     client.query("SELECT * FROM clients WHERE id=$1", [id],
//         function (err, clients) {
//             if (err) return console.log(err);

//             res.render("editClient.hbs", {
//                 client: clients.rows[0]
//             });
//         });
// });

// app.get("/sales/addToCart/:id", urlencodedParser, function (req, res) {
//     const id = req.params.id;
//     // Выбор товара из базы данных
//     client.query("SELECT * FROM clothes WHERE id=$1", [id], function (err, clothe) {
//         if (err) return console.log(err);

//         // Добавление служащего в массив cart[]
//         cart.push(clothe.rows[0]);

//         // Переход на страницу просмотра списка служащих
//         res.redirect("/clothes");
//     });
// });

// app.get("/sales/getCart", function (req, res) {
//     // Вычисление стоимости товаров в Корзине
//     const totalPrice = cart.reduce((total, clothe) => total + clothe.price, 0);

//     client.query("SELECT * FROM clients", function (err, clients) {
//         if (err) return console.log(err);

//         res.render("Cart.hbs", {
//             cartClothes: cart,
//             totalPrice: totalPrice,
//             Clients: clients.rows
//         });
//     });
// });

// app.get("/clients/getHistory/:id", function (req, res) {
//     const clientId = req.params.id;

//     // Отбор покупок клиента из таблицы history
//     client.query("SELECT * FROM history WHERE clientid=$1", [clientId],
//         function (err, history) {
//             if (err) return console.log(err);


//             res.render("History.hbs", {
//                 History: history.rows
//             });
//         });
// });

// app.post("/clothes/postAddClothes", urlencodedParser, function (req, res) {

//     if (!req.body) return res.sendStatus(400);

//     const clothetype = req.body.clothetype;
//     const accessorytype = req.body.accessorytype;
//     const collection = req.body.collection;
//     const itemsize = req.body.itemsize;
//     const fittype = req.body.fittype;
//     const itemname = req.body.itemname;
//     const images = req.body.images;
//     const price = req.body.price;
//     const instock = req.body.instock;
//     const description = req.body.description;

//     client.query("INSERT INTO clothes (clothetype, accessorytype, collection, itemsize, fittype, itemname, images, price, instock, description) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)",
//         [clothetype, accessorytype, collection, itemsize, fittype, itemname, images, price, instock, description], function (err, data) {
//             if (err) return console.log(err);
//             res.redirect("/clothes");
//         });
// });

// app.post("/clothes/postEditClothe", urlencodedParser, function (req, res) {

//     if (!req.body) return res.sendStatus(400);

//     const id = req.body.id;
//     const clothetype = req.body.clothetype;
//     const accessorytype = req.body.accessorytype;
//     const collection = req.body.collection;
//     const itemsize = req.body.itemsize;
//     const fittype = req.body.fittype;
//     const itemname = req.body.itemname;
//     const images = req.body.images;
//     const price = req.body.price;
//     const instock = req.body.instock;
//     const description = req.body.description;

//     client.query("UPDATE clothes SET clothetype=$1, accessorytype=$2, collection=$3, itemsize=$4, fittype=$5, itemname=$6, images=$7, price=$8, instock=$9, description=$10 WHERE id=$11",
//         [clothetype, accessorytype, collection, itemsize, fittype, itemname, images, price, instock, description, id], function (err, data) {
//             if (err) return console.log(err);

//             res.redirect("/clothes");
//         });
// });

// app.post("/clothes/deleteClothe/:id", function (req, res) {
//     const id = req.params.id;
//     client.query("DELETE FROM clothes WHERE id=$1", [id],
//         function (err, data) {
//             if (err) return console.log(err);
//             res.redirect("/clothes");
//         });
// });

// app.post("/clients/postAddClient", urlencodedParser, function (req, res) {
//     if (!req.body) return res.sendStatus(400);

//     const clientname = req.body.clientname;
//     const birthyear = req.body.birthyear;
//     const address = req.body.address;
//     const phonenumber = req.body.phonenumber;

//     client.query("INSERT INTO clients (clientname, birthyear, address, phonenumber) VALUES($1, $2, $3, $4)",
//         [clientname, birthyear, address, phonenumber],
//         function (err, client) {
//             if (err) return console.log(err);

//             res.redirect("/clients");
//         });
// });

// app.post("/clients/postEditClient", urlencodedParser, function (req, res) {

//     if (!req.body) return res.sendStatus(400);

//     const clientname = req.body.clientname;
//     const address = req.body.address;
//     const phonenumber = req.body.phonenumber;
//     const birthyear = req.body.birthyear;
//     const id = req.body.id;

//     client.query("UPDATE clients SET clientname=$1, birthyear=$2, address=$3, phonenumber=$4 WHERE id=$5",
//         [clientname, birthyear, address, phonenumber, id], function (err, client) {
//             if (err) return console.log(err);

//             res.redirect("/clients");
//         });
// });

// app.post("/sales/cartToHistory", urlencodedParser, function (req, res) {

//     const clientId = req.body.id;

//     // Перебираем все товары в корзине и сохраняем их в истории покупок
//     cart.forEach(clothe => {
//         client.query("INSERT INTO history (clotheid, clientid) VALUES ($1, $2)",
//             [clothe.id, clientId], function (err) {
//                 if (err) console.log(err);
//             });
//     });

//     // Очищаем корзину после оформления заказа
//     cart = [];

//     res.redirect("/clothes");
// });

// client.connect();

// app.listen(3000, function () {
//     console.log("Server is ready to Connect...");
// });