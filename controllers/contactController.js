const asyncHandler = require('express-async-handler');
//@desc Get all contacts
//@route GET /api/contacts
//@access public
exports.getContacts = asyncHandler(async (req, res) => {
  res.status(200).json({message: "Get all contacts from contactRoutes"});
});

//@desc Get a contact
//@route GET /api/contacts/:id
//@access public
exports.getContact = asyncHandler(async (req, res) => {
  res.status(200).json({message: `Get contact for ${req.params.id}`});
});

//@desc create contacts
//@route GET /api/contacts
//@access public
exports.createContact = asyncHandler(async  (req, res) => {
  console.log("The request body is: ", req.body);
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    console.log("Validation error");
    res.status(400);
    throw new Error("All fields are mandatory");
  }
  console.log("Creating contact");
  res.status(201).json({message: "Create contacts"});
  console.log("Contact created");
});



//@desc Update contact
//@route GET /api/contacts
//@access public
exports.updateContact = asyncHandler(async (req, res) => {
  res.status(200).json({message: `Update contacts ${req.params.id}`});
});



//@desc delete contact
//@route GET /api/contacts
//@access public
exports.deleteContact = asyncHandler(async(req, res) => {
  res.status(204).json({message: `delete contacts for ${req.params.id}`});
});
