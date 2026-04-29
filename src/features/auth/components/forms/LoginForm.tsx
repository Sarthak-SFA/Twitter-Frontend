import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import type { LoginUserRequest, UserLoginDto } from "../../../../shared/types/Master";
import { loginUser } from "../../../../shared/services";
import { saveLoggedInUser } from "../../queries";
import TextBox from "../../../../shared/components/forms/textbox";
import Button from "../../../../shared/components/buttons";

export default function LoginForm() {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const { control, handleSubmit } = useForm<LoginUserRequest>({
    defaultValues: {
      userName: "",
      password: ""
    }
  });

  async function onSubmit(formData: LoginUserRequest): Promise<void> {
    try {
      setErrorMessage("");
      const result: UserLoginDto = await loginUser(formData);
      saveLoggedInUser(result);
      navigate("/");
    } catch {
      setErrorMessage("Invalid username or password.");
    }
  }

  return (
    <div className="auth-card">
      <h2>Login</h2>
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
            label="Login" 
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