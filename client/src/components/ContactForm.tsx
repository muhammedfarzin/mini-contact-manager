import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactSchema,
  type ContactFormInputs,
  type IContact,
} from "../validation/contactSchemas";
import { useEffect, useState } from "react";
import clsx from "clsx";

interface ContactFormProps {
  initialData?: IContact | null;
  onSubmit: (data: ContactFormInputs) => Promise<boolean>;
  onCancel?: () => void;
}

const ContactForm = ({ initialData, onSubmit, onCancel }: ContactFormProps) => {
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
    if (initialData) {
      reset(initialData);
    } else {
      reset();
    }
  }, [initialData, reset]);

  const onFormSubmit = async (data: ContactFormInputs) => {
    setIsSubmitting(true);
    const success = await onSubmit(data);
    setIsSubmitting(false);
    if (success) {
      reset();
    }
  };

  return (
    <div
      className={clsx(
        "p-6 bg-white rounded-lg",
        initialData ? "w-full max-w-md shadow-lg" : "shadow-md"
      )}
    >
      <h3 className={"mb-4 text-xl font-semibold"}>
        {initialData ? "Edit" : "Add New"} Contact
      </h3>
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        <div>
          <label
            htmlFor={`${initialData?._id}firstName`}
            className="block text-sm font-medium text-gray-700"
          >
            First Name
          </label>
          <input
            id={`${initialData?._id}firstName`}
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
            htmlFor={`${initialData?._id}lastName`}
            className="block text-sm font-medium text-gray-700"
          >
            Last Name
          </label>
          <input
            id={`${initialData?._id}lastName`}
            type="text"
            {...register("lastName")}
            className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label
            htmlFor={`${initialData?._id}email`}
            className="block text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            id={`${initialData?._id}email`}
            type="email"
            {...register("email")}
            className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${initialData?._id}phone`}
            className="block text-sm font-medium text-gray-700"
          >
            Phone
          </label>
          <input
            id={`${initialData?._id}phone`}
            type="tel"
            {...register("phone")}
            className="w-full px-3 py-2 mt-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div className={!!initialData ? "flex justify-end space-x-2" : ""}>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`px-4 py-2 font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 ${
              !initialData ? "w-full" : ""
            }`}
          >
            {isSubmitting
              ? "Saving..."
              : !!initialData
              ? "Save Changes"
              : "Save Contact"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
