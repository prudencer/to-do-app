/** CRUD routes definition */
const express = require('express');
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const auth = require('../middleware/auth');
const gmailUserOnly = require('../middleware/gmailUserOnly');
const validateTaskLength = require('../middleware/validateTaskLength');

const router = express.Router();

router.get('/', auth, gmailUserOnly, getTasks);
router.post('/', auth, gmailUserOnly, validateTaskLength, createTask);
router.put('/:id', auth, gmailUserOnly, validateTaskLength, updateTask);
router.delete('/:id', auth, gmailUserOnly, deleteTask);

module.exports = router;