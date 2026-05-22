"use client";

import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";

import { inquiryFromFormData, submitInquiry, type InquirySource } from "@/lib/inquiries";

type SubmitStatus = "idle" | "loading" | "success" | "error";

export function useFormSubmit(source: InquirySource) {
  const pathname = usePathname();
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = useCallback(
    async (form: HTMLFormElement) => {
      setStatus("loading");
      setErrorMessage(null);

      try {
        const input = inquiryFromFormData(form, source, pathname);
        await submitInquiry(input);
        form.reset();
        setStatus("success");
      } catch (err) {
        setStatus("error");
        setErrorMessage(
          err instanceof Error ? err.message : "Something went wrong. Please try again.",
        );
      }
    },
    [source, pathname],
  );

  const onFormSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      void handleSubmit(e.currentTarget);
    },
    [handleSubmit],
  );

  const clearFeedback = useCallback(() => {
    setStatus("idle");
    setErrorMessage(null);
  }, []);

  return {
    onFormSubmit,
    status,
    errorMessage,
    isSubmitting: status === "loading",
    clearFeedback,
  };
}
