const Task = require("../models/task");

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdDate: -1 });

    res.json({
      success: true,
      data: tasks
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.createTask = async (req, res) => {
  try {

    const {
      title,
      description,
      priority
    } = req.body;


    if (!title || title.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Task title cannot be empty"
      });
    }


    const task = await Task.create({
      title,
      description,
      priority
    });


    res.status(201).json({
      success: true,
      data: task
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


exports.updateTask = async (req, res) => {

  try {

    const { id } = req.params;

    const task = await Task.findById(id);


    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }


    const updatedTask = await Task.findByIdAndUpdate(
      id,
      {
        title: req.body.title,
        description: req.body.description,
        priority: req.body.priority
      },
      {
        new: true
      }
    );


    res.json({
      success: true,
      data: updatedTask
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.toggleStatus = async (req, res) => {

  try {

    const { id } = req.params;


    const task = await Task.findById(id);


    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }


    task.status =
      task.status === "Pending"
        ? "Completed"
        : "Pending";


    await task.save();


    res.json({
      success: true,
      data: task
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};


exports.deleteTask = async (req, res) => {

  try {

    const { id } = req.params;


    const task = await Task.findByIdAndDelete(id);


    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }


    res.json({
      success: true,
      message: "Task deleted successfully"
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};