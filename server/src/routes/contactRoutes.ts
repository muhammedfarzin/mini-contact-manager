import { Router } from "express";
import {
  createContact,
  getContacts,
  updateContact,
  deleteContact,
} from "../controllers/contactController";
import { protect } from "../middleware/authMiddleware";
import validate from "../middleware/validateMiddleware";
import {
  createContactSchema,
  updateContactSchema,
} from "../validation/contactSchemas";

const router = Router();

router.use(protect);

router
  .route("/")
  .get(getContacts)
  .post(validate(createContactSchema), createContact);

router
  .route("/:id")
  .put(validate(updateContactSchema), updateContact)
  .delete(deleteContact);

export { router as contactRoutes };
