type FormFeedbackProps = {
  status: "idle" | "loading" | "success" | "error";
  errorMessage?: string | null;
  successMessage?: string;
};

export function FormFeedback({
  status,
  errorMessage,
  successMessage = "Thank you — we've received your enquiry and will be in touch shortly.",
}: FormFeedbackProps) {
  if (status === "success") {
    return (
      <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800" role="status">
        {successMessage}
      </p>
    );
  }

  if (status === "error" && errorMessage) {
    return (
      <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
        {errorMessage}
      </p>
    );
  }

  return null;
}
