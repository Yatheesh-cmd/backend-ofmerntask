const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['pending', 'in-progress', 'completed'],
    default: 'pending'
  },
  color: {
    type: String,
    default: '#34D399'
  },
  category: {
    type: String,
    enum: ['today', 'daily', 'study'],
    default: 'today'
  }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);