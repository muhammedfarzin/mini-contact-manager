import api from "./apiService";
import type { IContact, ContactFormInputs } from "../validation/contactSchemas";

export const getContacts = async (): Promise<IContact[]> => {
  const { data } = await api.get("/contacts");
  return data;
};

export const createContact = async (
  contactData: ContactFormInputs
): Promise<IContact> => {
  const { data } = await api.post("/contacts", contactData);
  return data;
};

export const deleteContact = async (id: string): Promise<{ id: string }> => {
  const { data } = await api.delete(`/contacts/${id}`);
  return data;
};

export const updateContact = async (
  id: string,
  contactData: Partial<ContactFormInputs>
): Promise<IContact> => {
  const { data } = await api.put(`/contacts/${id}`, contactData);
  return data;
};
