const connectController = require("../Controllers/connectController.js");

const client = connectController.client;
let cart = connectController.cart;

exports.addToCart = function (req, res) {
    const id = req.params.id;
    // Выбор товара из базы данных
    client.query("SELECT * FROM clothes WHERE id=$1", [id], function (err, clothe) {
        if (err) return console.log(err);

        // Добавление служащего в массив cart[]
        cart.push(clothe.rows[0]);

        // Переход на страницу просмотра списка служащих
        res.redirect("/clothes");
    });
};

exports.getCart = function (req, res) {
    // Вычисление стоимости товаров в Корзине
    const totalPrice = cart.reduce((total, clothe) => total + clothe.price, 0);

    client.query("SELECT * FROM clients", function (err, clients) {
        if (err) return console.log(err);

        res.render("Sales/Cart.hbs", {
            cartClothes: cart,
            totalPrice: totalPrice,
            Clients: clients.rows
        });
    });
};

exports.cartToHistory = function (req, res) {

    const clientId = req.body.id;

    // Перебираем все товары в корзине и сохраняем их в истории покупок
    cart.forEach(clothe => {
        client.query("INSERT INTO history (clotheid, clientid) VALUES ($1, $2)",
            [clothe.id, clientId], function (err) {
                if (err) console.log(err);
            });
    });

    // Очищаем корзину после оформления заказа
    cart = [];

    res.redirect("/clothes");
};

exports.getHistory = function (req, res) {
    const clientId = req.params.id;

    // Отбор покупок клиента из таблицы history
    client.query("SELECT * FROM history WHERE clientid=$1", [clientId],
        function (err, history) {
            if (err) return console.log(err);


            res.render("Sales/History.hbs", {
                History: history.rows
            });
        });
};