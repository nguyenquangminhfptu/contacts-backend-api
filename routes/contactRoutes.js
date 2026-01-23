const express = require('express');
const router = express.Router();
const { getContact, getContacts, createContact, deleteContact, updateContact }
 = require('../controllers/contactController');
const validateToken = require('../middleware/validatetokenHandler');


router.use(validateToken);//áp dụng cho tất cả các route bên dưới
router.route("/").get(getContacts).post(createContact);
router.route("/:id").get(getContact).delete(deleteContact).put(updateContact);

module.exports = router;

