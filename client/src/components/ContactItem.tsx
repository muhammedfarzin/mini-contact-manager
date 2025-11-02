import type { IContact } from "../validation/contactSchemas";

const ContactItem = ({
  contact,
  onDelete,
  onEdit,
}: {
  contact: IContact;
  onDelete: (id: string) => void;
  onEdit: (contact: IContact) => void;
}) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-lg font-semibold">
            {contact.firstName} {contact.lastName}
          </h4>
          {contact.email && (
            <p className="text-sm text-gray-600">{contact.email}</p>
          )}
          {contact.phone && (
            <p className="text-sm text-gray-600">{contact.phone}</p>
          )}
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(contact)}
            className="px-3 py-1 text-sm font-medium text-white bg-yellow-500 rounded-md hover:bg-yellow-600 cursor-pointer"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(contact._id)}
            className="px-3 py-1 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactItem;
