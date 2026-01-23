import React, { useState, useCallback, memo } from "react";
import { Link, useNavigate } from "react-router-dom";
import Input from "../components/Input";
import Button from "../components/Button";
import Form from "../components/Form";
import { useRegister } from "../hooks/useRegister";
import toast from "react-hot-toast";
import { registerSchema } from "../validation/auth";

const RegisterPage: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const { mutate: register, isPending } = useRegister();

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      const result = registerSchema.safeParse({ name, email, password });
      if (!result.success) {
        const firstError = result.error.issues[0]?.message;
        toast.error(firstError || "Invalid input");
        return;
      }

      register(
        { name, email, password },
        {
          onSuccess: () => {
            toast.success("Registered successfully!");
            navigate("/dashboard");
          },
          onError: (err) => {
            const msg =
              err instanceof Error ? err.message : "Registration failed";
            toast.error(msg);
          },
        },
      );
    },
    [name, email, password, register, navigate],
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 rounded shadow">
        <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
        <Form onSubmit={handleSubmit}>
          <Input
            label="Name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <Button type="submit" isLoading={isPending}>
            Register
          </Button>
        </Form>
        <p className="mt-4 text-sm text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default memo(RegisterPage);
