const express = require("express");
const taskController = require("../controllers/taskController");

const router = express.Router();


router.route("/")
    .get(taskController.getTasks)
    .post(taskController.createTask);



router.route("/:id")
    .patch(taskController.updateTask)
    .delete(taskController.deleteTask);



router.patch("/:id/status", taskController.toggleStatus);



module.exports = router;