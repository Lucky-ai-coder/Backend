const Subject = require('../models/Subject');



exports.createSubject = async (req, res) => {
  const { name, lessons, instructor } = req.body;

  try {
    

   

    let subject= new Subject({ name, lessons, instructor });
    await subject.save();

    res.status(201).json({ message: 'Subject registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};


exports.getSubject = async (req, res) => {
  try {
    const subjects = await Subject.find().populate('instructor', 'name email');
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};