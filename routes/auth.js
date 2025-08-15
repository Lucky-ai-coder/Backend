const express = require('express');
const router = express.Router();
const { register, login ,getUsers,getUserById,updateUser,deleteUser} = require('../controllers/authController');


router.post('/register', register);
router.post('/login', login);
router.get('/users', getUsers);
router.get('/users/:id', getUserById); // Get single user by ID
router.put('/users/:id', updateUser); // Update
router.delete('/users/:id', deleteUser); // Delete user


module.exports = router;
