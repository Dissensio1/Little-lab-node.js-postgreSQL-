const express = require("express");
const clothesController = require("../Controllers/clothesController.js");
//==================================================================

const clothesRouter = express.Router();

clothesRouter.use("/addClothe", clothesController.addClothe);
clothesRouter.use("/postAddClothe", clothesController.postAddClothe);

clothesRouter.use("/editClothe/:id", clothesController.editClothe);
clothesRouter.use("/postEditClothe", clothesController.postEditClothe);

clothesRouter.use("/deleteClothe/:id", clothesController.deleteClothe);

clothesRouter.use("/", clothesController.getClothes);

module.exports = clothesRouter;
