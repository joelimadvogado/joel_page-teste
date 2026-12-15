"use server";

import { headers } from "next/headers";
import { after } from "next/server";
import { z } from "zod";
import { SITE_DATA } from "@/content/siteData";
import { checkRateLimit } from "@/lib/rateLimit";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Nome deve ter pelo menos 2 caracteres" })
    .max(120, { message: "Nome deve ter no máximo 120 caracteres" }),
  email: z
    .string()
    .trim()
    .email({ message: "E-mail inválido" })
    .max(254, { message: "E-mail muito longo" }),
  phone: z
    .string()
    .trim()
    .min(10, { message: "Informe um telefone válido com DDD" })
    .max(25, { message: "Telefone inválido" }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Mensagem deve ter pelo menos 10 caracteres" })
    .max(2000, { message: "Mensagem deve ter no máximo 2000 caracteres" }),
  lgpdConsent: z.literal("on", {
    error: "Confirme ciência da Política de Privacidade para prosseguir",
  }),
});

const whatsappTriageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Informe seu nome (mínimo 2 caracteres)" })
    .max(120, { message: "Nome deve ter no máximo 120 caracteres" }),
  area: z.enum(["Direito Previdenciário", "Direito Civil", "Outra demanda"], {
    error: "Selecione a área de atendimento",
  }),
  summary: z
    .string()
    .trim()
    .max(500, { message: "Resumo deve ter no máximo 500 caracteres" })
    .optional()
    .default(""),
});

export type FormState = {
  success?: boolean;
  message?: string;
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
    message?: string[];
    lgpdConsent?: string[];
  };
};

export type WhatsAppTriageState = {
  success?: boolean;
  message?: string;
  whatsappUrl?: string;
  errors?: {
    name?: string[];
    area?: string[];
    summary?: string[];
  };
};

async function getClientKey(prefix: string): Promise<string> {
  try {
    const hdrs = await headers();
    const forwarded = hdrs.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0]?.trim() : hdrs.get("x-real-ip");
    return `${prefix}:${ip || "unknown"}`;
  } catch {
    return `${prefix}:local`;
  }
}

function isHoneypotTriggered(formData: FormData): boolean {
  const trap = formData.get("website");
  return typeof trap === "string" && trap.trim().length > 0;
}

async function sendViaResend(payload: {
  subject: string;
  replyTo?: string;
  text: string;
}): Promise<{ delivered: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { delivered: false };
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || SITE_DATA.contacts.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Joel Lima Advocacia <contato@joellimaadvocacia.com.br>";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: payload.replyTo,
        subject: payload.subject,
        text: payload.text,
      }),
    });

    if (!response.ok) {
      return {
        delivered: false,
        error: `Falha no serviço de e-mail (status ${response.status})`,
      };
    }

    return { delivered: true };
  } catch {
    return {
      delivered: false,
      error: "Erro de conexão ao enviar e-mail",
    };
  }
}

export async function sendEmail(_prevState: FormState, formData: FormData): Promise<FormState> {
  if (isHoneypotTriggered(formData)) {
    return {
      success: false,
      message: "Não foi possível processar o envio.",
    };
  }

  const clientKey = await getClientKey("contact");
  const rate = checkRateLimit(clientKey, 5, 10 * 60 * 1_000);
  if (!rate.allowed) {
    return {
      success: false,
      message: "Muitas tentativas em sequência. Aguarde alguns minutos antes de tentar novamente.",
    };
  }

  const rawData = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    message: String(formData.get("message") ?? ""),
    lgpdConsent: formData.get("lgpdConsent"),
  };

  const result = contactSchema.safeParse(rawData);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
    };
  }

  const { name, email, phone, message } = result.data;

  const delivery = await sendViaResend({
    subject: `[Site] Novo contato de ${name}`,
    replyTo: email,
    text: [
      `Novo contato recebido pelo site ${SITE_DATA.office.fullName}:`,
      "",
      `Nome: ${name}`,
      `E-mail: ${email}`,
      `Telefone/WhatsApp: ${phone}`,
      "",
      "Mensagem:",
      message,
    ].join("\n"),
  });

  if (process.env.RESEND_API_KEY && !delivery.delivered) {
    return {
      success: false,
      message:
        "Não foi possível enviar sua mensagem no momento. Por favor, tente novamente em instantes.",
    };
  }

  return {
    success: true,
    message: "Mensagem enviada com sucesso! Nossa equipe retornará o contato em breve.",
  };
}

export async function startWhatsAppTriage(
  _prevState: WhatsAppTriageState,
  formData: FormData
): Promise<WhatsAppTriageState> {
  if (isHoneypotTriggered(formData)) {
    return {
      success: false,
      message: "Não foi possível iniciar o atendimento.",
    };
  }

  const clientKey = await getClientKey("whatsapp");
  const rate = checkRateLimit(clientKey, 5, 10 * 60 * 1_000);
  if (!rate.allowed) {
    return {
      success: false,
      message: "Muitas solicitações recentes. Aguarde alguns minutos e tente novamente.",
    };
  }

  const rawData = {
    name: String(formData.get("name") ?? ""),
    area: String(formData.get("area") ?? ""),
    summary: String(formData.get("summary") ?? ""),
  };

  const result = whatsappTriageSchema.safeParse(rawData);
  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
    };
  }

  const { name, area, summary } = result.data;
  const rawNumber = (process.env.WHATSAPP_NUMBER || SITE_DATA.contacts.whatsappDigits).replace(
    /\D/g,
    ""
  );

  const greetingLines = [
    `Olá! Meu nome é ${name}.`,
    `Gostaria de atendimento jurídico na área de *${area}*.`,
  ];
  if (summary) {
    greetingLines.push(`Resumo: ${summary}`);
  }

  const whatsappUrl = `https://wa.me/${rawNumber}?text=${encodeURIComponent(
    greetingLines.join("\n")
  )}`;

  // Registra pré-triagem por e-mail quando Resend estiver ativo (sem bloquear o cliente)
  if (process.env.RESEND_API_KEY) {
    const notifyTriage = () =>
      sendViaResend({
        subject: `[WhatsApp Site] Pré-triagem: ${name} (${area})`,
        text: [
          `Solicitação de atendimento via WhatsApp iniciada no site:`,
          "",
          `Nome: ${name}`,
          `Área: ${area}`,
          summary ? `Resumo: ${summary}` : "Resumo: (não informado)",
        ].join("\n"),
      });

    try {
      after(async () => {
        await notifyTriage();
      });
    } catch {
      void notifyTriage();
    }
  }

  return {
    success: true,
    whatsappUrl,
    message: "Atendimento validado. Redirecionando para o WhatsApp oficial do escritório...",
  };
}
