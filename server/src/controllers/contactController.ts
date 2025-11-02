import asyncHandler from "express-async-handler";
import Contact from "../models/contactModel";
import {
  CreateContactBody,
  UpdateContactBody,
} from "../validation/contactSchemas";

export const createContact = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, phone } = req.body as CreateContactBody;

  if (!req.user) {
    res.status(401);
    throw new Error("Unauthorized");
  }

  const contact = await Contact.create({
    user: req.user.id,
    firstName,
    lastName,
    email,
    phone,
  });

  res.status(201).json(contact);
});

export const getContacts = asyncHandler(async (req, res) => {
  if (!req.user) {
    res.status(401);
    throw new Error("Unauthorized");
  }

  const contacts = await Contact.find({ user: req.user.id }).sort({
    firstName: 1,
    lastName: 1,
  });

  res.status(200).json(contacts);
});

export const updateContact = asyncHandler(async (req, res) => {
  if (!req.user) {
    res.status(401);
    throw new Error("Unauthorized");
  }

  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }

  if (contact.user.toString() !== req.user.id) {
    res.status(403);
    throw new Error("User not authorized to update this contact");
  }

  const updateData = req.body as UpdateContactBody;

  const updatedContact = await Contact.findByIdAndUpdate(
    req.params.id,
    updateData,
    {
      new: true,
    }
  );

  res.status(200).json(updatedContact);
});

export const deleteContact = asyncHandler(async (req, res) => {
  if (!req.user) {
    res.status(401);
    throw new Error("Unauthorized");
  }

  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    res.status(404);
    throw new Error("Contact not found");
  }

  if (contact.user.toString() !== req.user.id) {
    res.status(403);
    throw new Error("User not authorized to delete this contact");
  }

  await contact.deleteOne();

  res.status(200).json({ id: req.params.id, message: "Contact removed" });
});
