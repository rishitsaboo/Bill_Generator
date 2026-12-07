import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { loginUser } from "../api/authApi";
import Input from "./ui/Input";

interface LoginForm {
  email: string;
  password: string;
}

type FieldErrors = Partial<Record<keyof LoginForm, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginForm>({ email: "", password: "" });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): FieldErrors => {
    const errors: FieldErrors = {};
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!EMAIL_RE.test(formData.email.trim()))
      errors.email = "Enter a valid email address";
    if (!formData.password) errors.password = "Password is required";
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
      const data = await loginUser(formData);
      if (!data?.token) {
        throw new Error(data?.message || "Login failed");
      }
      localStorage.setItem("auth_token", data.token);
      toast.success("Login successful");
      navigate("/dashboard");
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Login failed";
      setFormError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h1 className="font-serif text-3xl text-stone-900">Welcome back</h1>
      <p className="mt-2 text-sm leading-relaxed text-stone-600">
        Sign in to manage bills, products, and orders.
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
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          error={fieldErrors.password}
          autoComplete="current-password"
          required
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-yellow-900 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition duration-200 hover:bg-yellow-800 active:translate-y-px active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <p className="mt-6 text-sm text-stone-600">
        Don&apos;t have an account?{" "}
        <Link to="/register" className="font-semibold text-yellow-900 hover:underline">
          Create one
        </Link>
      </p>

      <div className="mt-8 rounded-xl border border-stone-200 bg-white/70 px-4 py-3">
        <p className="text-xs font-semibold text-stone-700">Demo login</p>
        <p className="mt-1 text-xs leading-relaxed text-stone-500">
          Email: admin123@gmailcom · Password: admin123
        </p>
        <button
          type="button"
          onClick={() => {
            setFormData({ email: "admin123@gmailcom", password: "admin123" });
            setFieldErrors({});
            setFormError("");
          }}
          className="mt-2 text-xs font-semibold text-yellow-900 hover:underline"
        >
          Fill demo credentials
        </button>
      </div>
    </div>
  );
}
