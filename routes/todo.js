const express = require("express");
const router = express.Router();
const { body } = require("express-validator");

// Controllers
const {
  createTodo,
  getMyTodos,
  getTodo,
  updateTodo,
  deleteTodo,
  adminDeleteUserTodos,
} = require("../controllers/todoController");

const auth = require("../middleware/authMiddleware");

const todoValidation = [
  body("title").notEmpty().withMessage("Title is required"),
  body("description").optional().isString(),
];

/**
 * @swagger
 * tags:
 *   name: Todo
 *   description: Todo Management API
 */

/**
 * @swagger
 * /api/todo/createtodo:
 *   post:
 *     summary: Create a new Todo
 *     tags: [Todo]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Todo created successfully
 *       400:
 *         description: Validation error
 *       401:
 *         description: Unauthorized
 */
router.post("/createtodo", auth, todoValidation, createTodo);

/**
 * @swagger
 * /api/todo/getalltodo:
 *   get:
 *     summary: Get all Todos of logged-in user
 *     tags: [Todo]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user todos
 *       401:
 *         description: Unauthorized
 */
router.get("/getalltodo", auth, getMyTodos);

/**
 * @swagger
 * /api/todo/getbyuser/{id}:
 *   get:
 *     summary: Get a specific Todo by Todo ID
 *     tags: [Todo]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Todo ID
 *     responses:
 *       200:
 *         description: Todo fetched successfully
 *       404:
 *         description: Todo not found
 *       401:
 *         description: Unauthorized
 */
router.get("/getbyuser/:id", auth, getTodo);

/**
 * @swagger
 * /api/todo/updatebyadmin/{id}:
 *   put:
 *     summary: Update a todo by ID (Admin)
 *     tags: [Todo]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Todo ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Todo updated successfully
 *       400:
 *         description: Validation error
 *       404:
 *         description: Todo not found
 *       401:
 *         description: Unauthorized
 */
router.put("/updatebyadmin/:id", auth, todoValidation, updateTodo);

/**
 * @swagger
 * /api/todo/delete/{id}:
 *   delete:
 *     summary: Delete a Todo by ID
 *     tags: [Todo]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Todo ID
 *     responses:
 *       200:
 *         description: Todo deleted successfully
 *       404:
 *         description: Todo not found
 *       401:
 *         description: Unauthorized
 */
router.delete("/delete/:id", auth, deleteTodo);

/**
 * @swagger
 * /api/todo/admin/user/{userId}:
 *   delete:
 *     summary: Admin delete all Todos of a user
 *     tags: [Todo]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         schema:
 *           type: string
 *         required: true
 *         description: User ID whose todos need to be deleted
 *     responses:
 *       200:
 *         description: All user todos deleted
 *       401:
 *         description: Unauthorized
 */
router.delete("/admin/user/:userId", auth, adminDeleteUserTodos);

module.exports = router;
