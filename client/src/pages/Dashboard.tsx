import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Navigate, useNavigate } from "react-router-dom";
import type { IContact, ContactFormInputs } from "../validation/contactSchemas";
import {
  getContacts,
  createContact,
  deleteContact,
  updateContact,
} from "../api/contactService";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import ContactForm from "../components/ContactForm";
import ContactList from "../components/ContactList";
import ConfirmModal from "../components/ConfirmModal";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [contacts, setContacts] = useState<IContact[]>([]);
  const [editingContact, setEditingContact] = useState<IContact | null>(null);
  const [contactToDelete, setContactToDelete] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user) {
      getContacts()
        .then((data) => setContacts(data))
        .catch(() => {
          toast.error("Failed to fetch contacts. Please log in again.");
          logout();
          navigate("/login");
        })
        .finally(() => setIsLoading(false));
    }
  }, []);

  const handleCreateContact = async (
    formData: ContactFormInputs
  ): Promise<boolean> => {
    try {
      const newContact = await createContact(formData);
      setContacts((contacts) => [newContact, ...contacts]);
      toast.success("Contact created!");
      return true;
    } catch (error) {
      toast.error("Failed to create contact");
      return false;
    }
  };

  const handleDeleteContactClick = (id: string) => {
    setContactToDelete(id);
  };

  const handleConfirmDelete = async () => {
    if (!contactToDelete) return;

    try {
      await deleteContact(contactToDelete);
      setContacts(
        contacts.filter((contact) => contact._id !== contactToDelete)
      );
      toast.success("Contact deleted");
    } catch (error) {
      toast.error("Failed to delete contact");
    } finally {
      setContactToDelete(null);
    }
  };

  const handleCloseDeleteModal = () => {
    setContactToDelete(null);
  };

  const handleEditClick = (contact: IContact) => {
    setEditingContact(contact);
  };

  const handleSaveUpdate = async (
    id: string,
    formData: ContactFormInputs
  ): Promise<boolean> => {
    try {
      const updatedContact = await updateContact(id, formData);
      setContacts(
        contacts.map((contact) =>
          contact._id === id ? updatedContact : contact
        )
      );

      setEditingContact(null);
      toast.success("Contact updated!");
      return true;
    } catch (error) {
      toast.error("Failed to update contact");
      return false;
    }
  };

  const handleCancelEdit = () => {
    setEditingContact(null);
  };

  return user ? (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="container px-4 py-2 mx-auto max-w-7xl">
        <h1 className="my-2 text-3xl font-bold text-gray-800">Your Contacts</h1>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Column 1: Create Contact Form */}
          <div className="md:col-span-1">
            <ContactForm onSubmit={handleCreateContact} />
          </div>

          {/* Column 2: Contact List */}
          <div className="md:col-span-2">
            {isLoading ? (
              <div className="p-6 text-center bg-white rounded-lg shadow-md">
                <p>Loading contacts...</p>
              </div>
            ) : (
              <ContactList
                contacts={contacts}
                onDelete={handleDeleteContactClick}
                onEdit={handleEditClick}
              />
            )}
          </div>
        </div>
      </main>

      {editingContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <ContactForm
            onSubmit={(data) => handleSaveUpdate(editingContact._id, data)}
            initialData={editingContact}
            onCancel={handleCancelEdit}
          />
        </div>
      )}

      <ConfirmModal
        isOpen={!!contactToDelete}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        title="Delete Contact"
        message="Are you sure you want to delete this contact?"
        confirmText="Delete"
      />
    </div>
  ) : (
    <Navigate to="/login" />
  );
};

export default Dashboard;
