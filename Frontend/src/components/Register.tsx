import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { registerUser } from "../api/authApi";
import Input from "./ui/Input";

interface RegisterForm {
  email: string;
  adminKey: string;
  password: string;
}

type FieldErrors = Partial<Record<keyof RegisterForm, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegisterForm>({
    email: "",
    adminKey: "",
    password: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!EMAIL_RE.test(formData.email.trim()))
      errors.email = "Enter a valid email address";
    if (!formData.adminKey.trim()) errors.adminKey = "Admin secret key is required";
    if (!formData.password) errors.password = "Password is required";
    else if (formData.password.length < 8)
      errors.password = "Password must be at least 8 characters";
    return errors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    if (formError) setFormError("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    try {
      setIsSubmitting(true);
      await registerUser(formData);
      toast.success("Account created. Sign in to continue.");
      navigate("/login");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Registration failed";
      setFormError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="font-serif text-3xl text-stone-900">Create your account</h1>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        Admin access for the Kavita&apos;s Kitchen billing workspace.
      </p>

      {formError && (
        <p
          role="alert"
          className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
        >
          {formError}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-8 flex flex-col gap-5">
        <Input
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={fieldErrors.email}
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
        <Input
          label="Admin secret key"
          name="adminKey"
          type="password"
          value={formData.adminKey}
          onChange={handleChange}
          error={fieldErrors.adminKey}
          hint="Provided by the shop owner to register an admin."
          autoComplete="off"
          required
        />
        <Input
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          error={fieldErrors.password}
          hint="At least 8 characters."
          autoComplete="new-password"
          required
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-900 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition duration-200 hover:bg-yellow-800 active:translate-y-px active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-sm text-stone-600">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-yellow-900 hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
