import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactSchema,
  type ContactFormInputs,
  type IContact,
} from "../validation/contactSchemas";
import { useState, useEffect } from "react";

interface EditContactModalProps {
  contact: IContact | null;
  onSave: (id: string, data: ContactFormInputs) => Promise<boolean>;
  onClose: () => void;
}

const EditContactModal = ({
  contact,
  onSave,
  onClose,
}: EditContactModalProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInputs>({
    resolver: zodResolver(contactSchema),
  });

  useEffect(() => {
    if (contact) {
      reset({
        firstName: contact.firstName,
        lastName: contact.lastName || "",
        email: contact.email || "",
        phone: contact.phone || "",
      });
    }
  }, [contact, reset]);

  if (!contact) return null;

  const onFormSubmit = async (data: ContactFormInputs) => {
    setIsSubmitting(true);
    const success = await onSave(contact._id, data);
    setIsSubmitting(false);
    if (success) {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      {/* Modal Content */}
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-xl">
        <h3 className="mb-4 text-xl font-semibold">Edit Contact</h3>
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
          <div>
            <label
              htmlFor="edit_firstName"
              className="block text-sm font-medium text-gray-700"
            >
              First Name
            </label>
            <input
              id="edit_firstName"
              type="text"
              {...register("firstName")}
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.firstName && (
              <p className="mt-1 text-xs text-red-600">
                {errors.firstName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="edit_lastName"
              className="block text-sm font-medium text-gray-700"
            >
              Last Name
            </label>
            <input
              id="edit_lastName"
              type="text"
              {...register("lastName")}
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="edit_email"
              className="block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              id="edit_email"
              type="email"
              {...register("email")}
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="edit_phone"
              className="block text-sm font-medium text-gray-700"
            >
              Phone
            </label>
            <input
              id="edit_phone"
              type="tel"
              {...register("phone")}
              className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-400"
            >
              {isSubmitting ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditContactModal;
