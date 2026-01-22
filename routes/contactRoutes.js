const express = require('express');
const router = express.Router();
const { getContact, getContacts, createContact, deleteContact, updateContact }
 = require('../controllers/contactController');
router.route("/").get(getContacts).post(createContact).put(updateContact);
router.route("/:id").get(getContact).delete(deleteContact);

module.exports = router;