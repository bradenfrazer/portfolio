import { useState, type FormEvent } from "react";
import { cx } from "class-variance-authority";
import { Section } from "./Section";
import { buttonVariants } from "./ui/buttonVariants";
import { Input } from "./ui/Input";
import { Label } from "./ui/Label";
import { Textarea } from "./ui/Textarea";
import { PhoneIcon, MapPinIcon, EnvelopeIcon } from "@heroicons/react/24/solid";

type SubmitState = "idle" | "submitting" | "success" | "error";

export const Contact = () => {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => {
      body.append(key, String(value));
    });

    setSubmitState("submitting");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });

      if (!response.ok) {
        throw new Error(`Form submission failed with ${response.status}`);
      }

      form.reset();
      setSubmitState("success");
    } catch {
      setSubmitState("error");
    }
  };

  return (
    <Section title="Contact" variant="light" className="pt-[12vw] md:pt-[12vw]">
      <div>
        <p>
          Have any questions? Like my work? You can contact me using this form
          and I'll get back to you as soon as I can!
        </p>
        <hr className="border-gray-950" />
        <ul className="list-none p-0 text-gray-950">
          <li className="flex gap-2 whitespace-nowrap p-0">
            <MapPinIcon className="w-5" aria-hidden="true" />
            <span className="font-medium">Dallas, TX</span>
          </li>
          <li className="flex gap-2 whitespace-nowrap p-0">
            <EnvelopeIcon className="w-5" aria-hidden="true" />
            <a href="mailto:bradenfrazer@gmail.com">bradenfrazer@gmail.com</a>
          </li>
          <li className="flex gap-2 whitespace-nowrap p-0">
            <PhoneIcon className="w-5" aria-hidden="true" />
            <a href="tel:2819097514">281-909-7514</a>
          </li>
        </ul>
      </div>
      <form
        name="contact-form"
        method="POST"
        action="/"
        netlify-honeypot="company"
        data-netlify="true"
        onSubmit={handleSubmit}
        className="mt-8 flex w-full flex-col gap-4 md:mt-0"
      >
        <input type="hidden" name="form-name" value="contact-form" />

        <Label htmlFor="contact-name">
          Name
          <Input
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            required
          />
        </Label>

        <Label className="hidden" htmlFor="contact-company" aria-hidden="true">
          Company
          <Input
            id="contact-company"
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
          />
        </Label>

        <Label htmlFor="contact-email">
          Email
          <Input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            required
          />
        </Label>

        <Label htmlFor="contact-message">
          Message
          <Textarea id="contact-message" name="message" rows={5} required />
        </Label>

        <button
          type="submit"
          disabled={submitState === "submitting"}
          className={cx(
            buttonVariants({ variant: "primary" }),
            "self-start disabled:cursor-not-allowed disabled:opacity-60",
          )}
        >
          {submitState === "submitting" ? "Sending…" : "Send"}
        </button>
        <p
          role="status"
          aria-live="polite"
          className="min-h-6 m-0 text-sm font-medium text-gray-950"
        >
          {submitState === "success" &&
            "Thanks! Your message has been sent. I'll get back to you soon."}
          {submitState === "error" &&
            "Sorry, something went wrong. Please try again or email bradenfrazer@gmail.com."}
        </p>
      </form>
    </Section>
  );
};
