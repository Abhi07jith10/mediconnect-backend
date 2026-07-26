const express = require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')
const {
  getAllPatients,
  getPatientById,
  createPatient,
  updatePatient,
} = require('../controllers/patientController')

router.get('/', protect, getAllPatients)
router.get('/:id', protect, getPatientById)
router.post('/', protect, createPatient)
router.put('/:id', protect, updatePatient)

module.exports = router