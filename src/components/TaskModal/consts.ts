import { FormFieldMap, ITaskForm } from "../../models/form";

export const formRules = {
  title: {
    required: "Task must have a name.",
    minLength: {
      value: 3,
      message: "Task name must consist of minimum 3 characters",
    },
  },
  email: {
    required: "You should enter an email.",
    pattern: {
      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      message: "Invalid email address",
    },
  },
  phone: {
    required: "You should enter a phone number.",
    pattern: {
      value: /^[0-9]+$/,
      message: "Only numbers are allowed",
    },
    minLength: {
      value: 5,
      message: "Phone number should have the length of 5",
    },
    maxLength: {
      value: 5,
      message: "Phone number should have the length of 5",
    },
  },
  description: { required: "You should enter a description." },
};

export const fieldOptions: FormFieldMap<ITaskForm> = {
  title: {
    placeholder: "Task name...",
    name: "title",
    label: "Task name: ",
  },
  email: {
    placeholder: "kamran@example.com",
    name: "email",
    label: "Email: ",
  },
  phone: {
    placeholder: "12345",
    name: "phone",
    label: "Phone number: ",
  },
  description: {
    placeholder: "Task description...",
    name: "description",
    label: "Task description: ",
  },
};
