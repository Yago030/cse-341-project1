
const router = require('express').Router();

const mongodb = require('../data/database');
const ObjectId = require('mongodb').ObjectId;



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



router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, email, favoriteColor, birthday } = req.body;

    if (!firstName || !lastName || !email || !favoriteColor || !birthday) {
      return res.status(400).json({
        message:
          'All fields are required: firstName, lastName, email, favoriteColor, birthday',
      });
    }

    const newContact = { firstName, lastName, email, favoriteColor, birthday };

    const result = await mongodb
      .getDatabase()
      .db('contactsDB')
      .collection('contacts')
      .insertOne(newContact);

    if (result.acknowledged) {
      res.status(201).json({ id: result.insertedId });
    } else {
      res.status(500).json({ message: 'An error occurred while creating the contact.' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.put('/:id', async (req, res) => {
  try {
    const contactId = new ObjectId(req.params.id);
    const { firstName, lastName, email, favoriteColor, birthday } = req.body;

    if (!firstName || !lastName || !email || !favoriteColor || !birthday) {
      return res.status(400).json({
        message:
          'All fields are required: firstName, lastName, email, favoriteColor, birthday',
      });
    }

    const updatedContact = { firstName, lastName, email, favoriteColor, birthday };

    const result = await mongodb
      .getDatabase()
      .db('contactsDB')
      .collection('contacts')
      .replaceOne({ _id: contactId }, updatedContact);

    if (result.modifiedCount > 0) {
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Contact not found.' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


router.delete('/:id', async (req, res) => {
  try {
    const contactId = new ObjectId(req.params.id);

    const result = await mongodb
      .getDatabase()
      .db('contactsDB')
      .collection('contacts')
      .deleteOne({ _id: contactId });

    if (result.deletedCount > 0) {
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Contact not found.' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



module.exports = router;