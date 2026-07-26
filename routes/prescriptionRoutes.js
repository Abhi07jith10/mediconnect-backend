const express = require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')
const {
  createPrescription,
  getPrescriptionsByPatient,
  getAllPrescriptions,
  updatePharmacistStatus,
} = require('../controllers/prescriptionController')

router.post('/', protect, createPrescription)
router.get('/', protect, getAllPrescriptions)
router.get('/patient/:patientId', protect, getPrescriptionsByPatient)
router.put('/:id/status', protect, updatePharmacistStatus)

module.exports = router