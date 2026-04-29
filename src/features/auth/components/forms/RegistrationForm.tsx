import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import type { RegisterUserRequest } from "../../../../shared/types/Master";
import { registerUser } from "../../../../shared/services/api";
import TextBox from "../../../../shared/components/forms/textbox";
import Button from "../../../../shared/components/buttons";

export default function RegisterForm() {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const { control, handleSubmit } = useForm<RegisterUserRequest>({
    defaultValues: {
      userName: "",
      name: "",
      password: ""
    }
  });

  async function onSubmit(formData: RegisterUserRequest): Promise<void> {
    try {
      setErrorMessage("");
      await registerUser(formData);
      navigate("/login");
    } catch {
      setErrorMessage("Registration failed.");
    }
  }

  return (
    <div className="auth-card">
      <h2>Register</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="userName"
          control={control}
          rules={{ required: "User name is required" }}
          render={({ field, fieldState }) => (
            <TextBox {...field} label="User Name" error={fieldState.error?.message} />
          )}
        />

        <Controller
          name="name"
          control={control}
          rules={{ required: "Name is required" }}
          render={({ field, fieldState }) => (
            <TextBox {...field} label="Name" error={fieldState.error?.message} />
          )}
        />

        <Controller
          name="password"
          control={control}
          rules={{ required: "Password is required" }}
          render={({ field, fieldState }) => (
            <TextBox {...field} type="password" label="Password" error={fieldState.error?.message} />
          )}
        />

        {errorMessage && <p className="form-error">{errorMessage}</p>}

        <Button 
          type="submit"
          label="Register"
          style={{
              backgroundColor: "#272888",
              color: "#fff",
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              fontWeight: "bold",
              cursor: "pointer"
            }} 
          />
      </form>
    </div>
  );
}