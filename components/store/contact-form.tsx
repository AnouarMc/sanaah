"use client";

import z from "zod";
import toast from "react-hot-toast";
import { Mail } from "lucide-react";
import { EmailSchema } from "@/schemas";
import { useState, FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { sendMessage } from "@/actions/contact";
import { Textarea } from "@/components/ui/textarea";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ email?: string; message?: string }>(
    {}
  );
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
    setErrors({ ...errors, [e.target.id]: "" });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    const emailResult = EmailSchema.safeParse(formData.email);
    const messageValid = formData.message.trim().length > 0;

    if (!emailResult.success || !messageValid) {
      const newErrors: typeof errors = {};
      if (!emailResult.success) {
        const tree = z.treeifyError(emailResult.error);
        newErrors.email = tree.errors?.[0];
      }
      if (!messageValid) {
        newErrors.message = "Message is required.";
      }
      setErrors(newErrors);
      setLoading(false);
      return;
    }

    try {
      const { success } = await sendMessage(formData);
      if (success) {
        toast.success("Message sent!");
        setFormData({ firstName: "", lastName: "", email: "", message: "" });
      } else {
        toast.error("Something went wrong. Please try again later.");
      }
    } catch {
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 gap-y-12 gap-x-4 lg:gap-x-24 my-12">
      <div className="flex items-center">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-light text-primary mb-4">
              Get in Touch
            </h1>
            <h2 className="text-xl text-primary mb-6">
              I'd like to hear from you!
            </h2>
            <p className="text-gray-600">
              If you have any inquiries or just want to say hi, please use the
              contact form!
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-600" />
              <a
                href="mailto:mchichou.anouar@gmail.com"
                className="text-gray-600 hover:text-amber-800 transition-colors underline"
              >
                mchichou.anouar@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6 bg-white p-8 rounded-md border">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="firstName"
                className="block text-sm text-gray-600 mb-2"
              >
                First Name
              </label>
              <Input
                id="firstName"
                type="text"
                disabled={loading}
                value={formData.firstName}
                onChange={handleChange}
                className="bg-transparent"
              />
            </div>
            <div>
              <label
                htmlFor="lastName"
                className="block text-sm text-gray-600 mb-2"
              >
                Last Name
              </label>
              <Input
                id="lastName"
                type="text"
                disabled={loading}
                value={formData.lastName}
                onChange={handleChange}
                className="bg-transparent"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm text-gray-600 mb-2">
              Email *
            </label>
            <Input
              id="email"
              type="text"
              disabled={loading}
              value={formData.email}
              onChange={handleChange}
              className="bg-transparent"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm text-gray-600 mb-2"
            >
              Message *
            </label>
            <Textarea
              id="message"
              rows={4}
              disabled={loading}
              value={formData.message}
              onChange={handleChange}
              className="bg-transparent resize-none [scrollbar-width:thin]"
            />
            {errors.message && (
              <p className="text-red-500 text-sm mt-1">{errors.message}</p>
            )}
          </div>

          <Button
            type="submit"
            disabled={loading}
            loading={loading}
            className="min-w-16"
          >
            Send
          </Button>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
