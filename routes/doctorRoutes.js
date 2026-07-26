const express = require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')
const { getAllDoctors, getDoctorById } = require('../controllers/doctorController')

router.get('/', protect, getAllDoctors)
router.get('/:id', protect, getDoctorById)

module.exports = router