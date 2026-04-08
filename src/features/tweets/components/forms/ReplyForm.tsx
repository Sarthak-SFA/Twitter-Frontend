import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { getLoggedInUser } from "../../../auth/queries";
import { createReply } from "../../queries";
import TextBox from "../../../../shared/components/forms/textbox";
import Button from "../../../../shared/components/buttons";

interface ReplyFormProps {
  tweetId: number;
  onSuccess: () => Promise<void>;
}

interface ReplyFormValues {
  content: string;
}

export default function ReplyForm(props: ReplyFormProps) {
  const [errorMessage, setErrorMessage] = useState("");
  const { control, handleSubmit, reset } = useForm<ReplyFormValues>({
    defaultValues: { content: "" }
  });

  async function onSubmit(formData: ReplyFormValues): Promise<void> {
    if (!getLoggedInUser()) {
      setErrorMessage("Please login first to reply.");
      return;
    }

    try {
      setErrorMessage("");
      await createReply(props.tweetId, formData.content);
      reset();
      await props.onSuccess();
    } catch (error) {
      console.error(error);
      setErrorMessage("Unable to add reply.");
    }
  }

  return (
    <form className="reply-inline-form" onSubmit={handleSubmit(onSubmit)}>
      <div className="reply-input-wrap">
        <Controller
          name="content"
          control={control}
          rules={{ required: "Reply is required" }}
          render={({ field, fieldState }) => (
            <TextBox
              {...field}
              placeholder="Post your reply..."
              error={fieldState.error?.message}
            />
          )}
        />
      </div>

      <div className="reply-button-wrap">
        <Button type="submit" label="Reply" />
      </div>

      {errorMessage && <p className="form-error reply-error">{errorMessage}</p>}
    </form>
  );
}