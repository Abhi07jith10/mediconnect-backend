const express = require('express')
const router = express.Router()
const protect = require('../middleware/authMiddleware')
const {
  createAppointment,
  getAllAppointments,
  getAppointmentsByPatient,
  updateAppointmentStatus,
} = require('../controllers/appointmentController')

router.post('/', protect, createAppointment)
router.get('/', protect, getAllAppointments)
router.get('/patient/:patientId', protect, getAppointmentsByPatient)
router.put('/:id', protect, updateAppointmentStatus)

module.exports = router