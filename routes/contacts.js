
const router = require('express').Router();

const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;



// Get all contacts
router.get('/', async (req, res) => {
  try {
    const result = await mongodb
      .getDatabase()
      .db('contactsDB')
      .collection('contacts')
      .find();

    const contacts = await result.toArray();

    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Get one contact by id
router.get('/:id', async (req, res) => {
  try {
    const contactId = new ObjectId(req.params.id);

    const result = await mongodb
      .getDatabase()
      .db('contactsDB')
      .collection('contacts')
      .find({ _id: contactId });

    const contacts = await result.toArray();

    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(contacts[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



module.exports = router;