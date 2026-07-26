const mongoose = require('mongoose')

const prescriptionSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true,
  },
  patientName: {
    type: String,
    required: true,
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  doctorName: {
    type: String,
    required: true,
  },
  medicines: {
    type: [String],
    required: true,
  },
  diet: {
    type: String,
    required: true,
  },
  note: {
    type: String,
    default: '',
  },
  pharmacistStatus: {
    type: String,
    enum: ['Preparing', 'Ready for Collection', 'Collected by Patient'],
    default: 'Preparing',
  },
}, { timestamps: true })

module.exports = mongoose.model('Prescription', prescriptionSchema)