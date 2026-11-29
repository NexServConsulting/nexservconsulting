import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { CONTACT_EMAIL } from "@/config/site";

export type ContactFormData = {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
};

const EMPTY: ContactFormData = { name: "", email: "", company: "", phone: "", message: "" };

/**
 * Shared state + submit logic for the contact forms (home page and service pages).
 * Posts to /api/contact and only reports success when the server confirms the email was sent.
 */
export const useContactForm = (source: string) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<ContactFormData>(EMPTY);
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);

    const honeypot = (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, website: honeypot, source }),
      });
      const result = await response.json().catch(() => ({ ok: false }));

      if (!response.ok || !result.ok) {
        throw new Error(result.error || `Please email ${CONTACT_EMAIL}.`);
      }

      toast({ title: "Message sent", description: "Thanks. We'll reply within one business day." });
      setFormData(EMPTY);
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Message not sent",
        description: err instanceof Error && err.message ? err.message : `Please email ${CONTACT_EMAIL}.`,
      });
    } finally {
      setSending(false);
    }
  };

  return { formData, handleChange, handleSubmit, sending };
};

/** Hidden field that bots fill in and people never see. Render inside the <form>. */
export const HONEYPOT_STYLE: React.CSSProperties = {
  position: "absolute",
  left: "-10000px",
  width: 1,
  height: 1,
  overflow: "hidden",
};
