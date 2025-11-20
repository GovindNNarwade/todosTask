const { validationResult } = require('express-validator');
const Todo = require('../models/Todo');


exports.createTodo = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ success: false, errors: errors.array() });

  try {
    const { title, description } = req.body;
    const todo = new Todo({ title, description, owner: req.user._id });
    await todo.save();

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: todo
    });
  } catch (err) {
    next(err);
  }
};


exports.getMyTodos = async (req, res, next) => {
  try {
    if (req.user.role === 'admin' && req.query.all === 'true') {
      const todos = await Todo.find().populate('owner', 'name email role');
      return res.json({
        success: true,
        message: "All todos fetched successfully (admin)",
        data: todos
      });
    }

    const todos = await Todo.find({ owner: req.user._id });

    res.json({
      success: true,
      message: "Your todos fetched successfully",
      data: todos
    });

  } catch (err) {
    next(err);
  }
};


exports.getTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo)
      return res.status(404).json({ success: false, message: 'Todo not found' });

    if (
      todo.owner.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Access denied: not authorized'
      });
    }

    res.json({
      success: true,
      message: "Todo fetched successfully",
      data: todo
    });

  } catch (err) {
    next(err);
  }
};


exports.updateTodo = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ success: false, errors: errors.array() });

  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo)
      return res.status(404).json({ success: false, message: 'Todo not found' });

    if (todo.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied: only owner can update'
      });
    }

    const allowedFields = ['title', 'description', 'completed'];
    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        todo[field] = req.body[field];
      }
    });

    await todo.save();

    res.json({
      success: true,
      message: "Todo updated successfully",
      data: todo
    });

  } catch (err) {
    next(err);
  }
};


exports.deleteTodo = async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo)
      return res.status(404).json({ success: false, message: 'Todo not found' });

    if (
      todo.owner.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Access denied: not authorized'
      });
    }

    await todo.remove();

    res.json({
      success: true,
      message: 'Todo deleted successfully'
    });

  } catch (err) {
    next(err);
  }
};


exports.adminDeleteUserTodos = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const result = await Todo.deleteMany({ owner: userId });

    res.json({
      success: true,
      message: "All todos of the user deleted successfully",
      deletedCount: result.deletedCount
    });
  } catch (err) {
    next(err);
  }
};
