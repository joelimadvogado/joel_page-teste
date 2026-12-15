"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { sendEmail, type FormState } from "@/app/actions/sendEmail";
import Button from "@/components/ui/Button";
import {
  FORM_INPUT_CLASS,
  FormFieldError,
  FormFieldLabel,
  HoneypotField,
} from "@/components/form/FormField";
import { SITE_DATA } from "@/content/siteData";
import { Send, Loader2 } from "lucide-react";

const initialState: FormState = {
  success: false,
  message: "",
  errors: {},
};

export default function ContactForm() {
  const [state, formAction] = useActionState(sendEmail, initialState);

  return (
    <form
      action={formAction}
      className="space-y-6 bg-white p-8 md:p-10 rounded-[2rem] border border-gray-100 shadow-sm"
    >
      <HoneypotField id="contact-website" />

      <div className="space-y-2">
        <FormFieldLabel htmlFor="name">Nome Completo</FormFieldLabel>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Ex: João da Silva"
          required
          maxLength={120}
          autoComplete="name"
          aria-invalid={Boolean(state?.errors?.name)}
          aria-describedby={state?.errors?.name ? "name-error" : undefined}
          className={FORM_INPUT_CLASS}
        />
        <FormFieldError id="name-error" error={state?.errors?.name} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <FormFieldLabel htmlFor="email">E-mail</FormFieldLabel>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="seu@email.com"
            required
            maxLength={254}
            autoComplete="email"
            aria-invalid={Boolean(state?.errors?.email)}
            aria-describedby={state?.errors?.email ? "email-error" : undefined}
            className={FORM_INPUT_CLASS}
          />
          <FormFieldError id="email-error" error={state?.errors?.email} />
        </div>

        <div className="space-y-2">
          <FormFieldLabel htmlFor="phone">Telefone / WhatsApp</FormFieldLabel>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="(87) 99999-9999"
            required
            maxLength={25}
            autoComplete="tel"
            aria-invalid={Boolean(state?.errors?.phone)}
            aria-describedby={state?.errors?.phone ? "phone-error" : undefined}
            className={FORM_INPUT_CLASS}
          />
          <FormFieldError id="phone-error" error={state?.errors?.phone} />
        </div>
      </div>

      <div className="space-y-2">
        <FormFieldLabel htmlFor="message">Mensagem</FormFieldLabel>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={2000}
          placeholder="Descreva brevemente sua dúvida ou solicitação jurídica..."
          required
          aria-invalid={Boolean(state?.errors?.message)}
          aria-describedby={state?.errors?.message ? "message-error" : undefined}
          className={`${FORM_INPUT_CLASS} resize-none`}
        />
        <FormFieldError id="message-error" error={state?.errors?.message} />
      </div>

      <div className="space-y-2">
        <label className="flex items-start gap-3 text-xs text-gray-600 cursor-pointer leading-relaxed">
          <input
            type="checkbox"
            name="lgpdConsent"
            required
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
          />
          <span>
            Concordo com o tratamento dos dados informados exclusivamente para retorno deste
            atendimento, conforme a{" "}
            <Link
              href={SITE_DATA.links.privacy}
              className="text-primary font-semibold underline underline-offset-2"
            >
              Política de Privacidade
            </Link>
            .
          </span>
        </label>
        <FormFieldError id="lgpd-error" error={state?.errors?.lgpdConsent} />
      </div>

      <div className="pt-2">
        <SubmitButton />
      </div>

      {state?.message && (
        <div
          role="status"
          aria-live="polite"
          className={`p-4 rounded-xl text-center text-sm font-medium animate-fade-slide-up ${
            state.success
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {state.message}
        </div>
      )}
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" variant="primary" disabled={pending} className="w-full py-4 text-sm">
      {pending ? (
        <>
          <Loader2 className="animate-spin mr-2" size={18} />
          Enviando...
        </>
      ) : (
        <>
          Enviar Mensagem <Send size={18} />
        </>
      )}
    </Button>
  );
}
