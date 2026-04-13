import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { createTweet } from "../../queries";
import TextArea from "../../../../shared/components/forms/textarea";
import Button from "../../../../shared/components/buttons";
import type { AddTweetFormValues } from "../../../../shared/types/Master";

export default function AddTweetForm() {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
  const { control, handleSubmit, } = useForm<AddTweetFormValues>({
    defaultValues: { content: "" }
  });

  async function onSubmit(formData: AddTweetFormValues): Promise<void> {
    try {
      setErrorMessage("");
      await createTweet(formData.content);
      navigate("/");
    } catch {
      setErrorMessage("Unable to add tweet.");
    }
  }

  return (
    <div className="tweet-form-card">
      <h2>Create Tweet</h2>
      <p className="tweet-form-subtitle">
        Share what's happening around you.
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          name="content"
          control={control}
          rules={{ required: "Tweet content is required" }}
          render={({ field, fieldState }) => (
            <TextArea
              {...field}
              label="Tweet"
              rows={5}
              placeholder="What's happening?"
              error={fieldState.error?.message}
            />
          )}
        />

        <div className="tweet-helper-text">
          <span>Keep it short and clear.</span>
        </div>

        {errorMessage && <p className="form-error">{errorMessage}</p>}

        <div style={{ marginTop: 16 }}>
          <Button 
                type="submit"
                label="Post Tweet"
                style={{
                  backgroundColor: "#f0e445",
                  color: "#0f0101",
                  padding: "10px 20px",
                  borderRadius: "8px",
                  border: "none",
                  fontWeight: "bold",
                  cursor: "pointer"
                }} 
           />
        </div>
      </form>
    </div>
  );
}