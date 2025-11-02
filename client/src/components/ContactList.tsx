import type { IContact } from "../validation/contactSchemas";
import ContactItem from "./ContactItem";

interface ContactListProps {
  contacts: IContact[];
  onDelete: (id: string) => void;
  onEdit: (contact: IContact) => void;
}

const ContactList = ({ contacts, onDelete, onEdit }: ContactListProps) => {
  if (contacts.length === 0) {
    return (
      <div className="p-6 text-center bg-white rounded-lg shadow-md">
        <p className="text-gray-500">
          No contacts found. Add one to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {contacts.map((contact) => (
        <ContactItem
          key={contact._id}
          contact={contact}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default ContactList;
