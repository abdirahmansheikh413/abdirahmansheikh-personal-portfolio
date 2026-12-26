import { useState, type FormEvent } from "react";
import { Button } from "./Button";
import { Input } from "./Input";
import { Textarea } from "./Textarea";
import { siteData } from "../helpers/siteData";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "sent" | "failed";

export const ContactForm = ({ className }: { className?: string }) => {
  const [status, setStatus] = useState<Status>("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${siteData.email}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = (await response.json()) as { success?: string | boolean };
      if (!response.ok || String(result.success) !== "true") throw new Error("not sent");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <form className={`${styles.form} ${className ?? ""}`} onSubmit={submit}>
      <input type="hidden" name="_subject" value="New message from your portfolio" />
      <input type="hidden" name="_template" value="table" />
      <input className={styles.trap} type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label htmlFor="name">Your name</label>
      <Input id="name" name="name" autoComplete="name" required className={styles.field} />
      <label htmlFor="email">Your email</label>
      <Input id="email" name="email" type="email" autoComplete="email" required className={styles.field} />
      <label htmlFor="message">Message</label>
      <Textarea id="message" name="message" rows={5} required className={styles.area} />
      <Button type="submit" size="lg" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </Button>
      <p role="status" className={styles.status}>
        {status === "sent" && "Message sent. I’ll reply by email."}
        {status === "failed" && (
          <>
            That didn’t send. Your message is still here, or you can email{" "}
            <a href={`mailto:${siteData.email}`}>{siteData.email}</a>.
          </>
        )}
      </p>
    </form>
  );
};
