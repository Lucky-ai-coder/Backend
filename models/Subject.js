const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  lessons: { type: Number, required: true,  },
 instructor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to User model
    required: true
  },
  

});

module.exports = mongoose.model('Subject', subjectSchema);
