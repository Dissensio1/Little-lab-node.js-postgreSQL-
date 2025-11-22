const express = require("express");
const clientsController = require("../Controllers/clientsController.js");
//================================================================

const clientRouter = express.Router();

clientRouter.use("/addClient", clientsController.addClient);
clientRouter.use("/postAddClient", clientsController.postAddClient);

clientRouter.use("/editClient/:id", clientsController.editClient);
clientRouter.use("/postEditClient", clientsController.postEditClient);

clientRouter.use("/", clientsController.getClients);

// Экспортирование объекта userRouter
module.exports = clientRouter;
