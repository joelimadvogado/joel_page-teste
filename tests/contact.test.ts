import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { sendEmail, startWhatsAppTriage } from "@/app/actions/sendEmail";
import { checkRateLimit, resetRateLimits } from "@/lib/rateLimit";

describe("Proteção anti-spam, validação, entrega e pré-triagem de atendimento", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    resetRateLimits();
    process.env = { ...originalEnv };
    delete process.env.RESEND_API_KEY;
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it("bloqueia submissão de formulário quando o honeypot é preenchido por bot", async () => {
    const formData = new FormData();
    formData.set("website", "https://spam-bot.example");
    formData.set("name", "Bot");
    formData.set("email", "bot@example.com");
    formData.set("phone", "87999999999");
    formData.set("message", "Mensagem automática de spam");
    formData.set("lgpdConsent", "on");

    const res = await sendEmail({}, formData);
    expect(res.success).toBe(false);
  });

  it("exige consentimento LGPD e valida campos obrigatórios no formulário de contato", async () => {
    const formData = new FormData();
    formData.set("name", "A");
    formData.set("email", "invalido");
    formData.set("phone", "123");
    formData.set("message", "curta");

    const res = await sendEmail({}, formData);
    expect(res.success).toBe(false);
    expect(res.errors?.name).toBeDefined();
    expect(res.errors?.email).toBeDefined();
    expect(res.errors?.phone).toBeDefined();
    expect(res.errors?.message).toBeDefined();
    expect(res.errors?.lgpdConsent).toBeDefined();
  });

  it("aceita envio válido do formulário de contato sem chave configurada em desenvolvimento", async () => {
    const formData = new FormData();
    formData.set("name", "Maria da Silva");
    formData.set("email", "maria@example.com");
    formData.set("phone", "(87) 99999-1234");
    formData.set("message", "Gostaria de agendar uma consulta sobre planejamento previdenciário.");
    formData.set("lgpdConsent", "on");

    const res = await sendEmail({}, formData);
    expect(res.success).toBe(true);
  });

  it("envia via Resend quando RESEND_API_KEY está presente e retorna sucesso em HTTP 200", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    const fetchMock = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(new Response(JSON.stringify({ id: "email_123" }), { status: 200 }));

    const formData = new FormData();
    formData.set("name", "José Oliveira");
    formData.set("email", "jose@example.com");
    formData.set("phone", "(87) 99999-0000");
    formData.set("message", "Solicito orientação sobre benefício assistencial BPC/LOAS.");
    formData.set("lgpdConsent", "on");

    const res = await sendEmail({}, formData);
    expect(res.success).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]?.[0]).toBe("https://api.resend.com/emails");
  });

  it("retorna erro explícito se a API do Resend responder com falha (HTTP 500)", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(new Response("error", { status: 500 }));

    const formData = new FormData();
    formData.set("name", "José Oliveira");
    formData.set("email", "jose@example.com");
    formData.set("phone", "(87) 99999-0000");
    formData.set("message", "Solicito orientação sobre benefício assistencial BPC/LOAS.");
    formData.set("lgpdConsent", "on");

    const res = await sendEmail({}, formData);
    expect(res.success).toBe(false);
    expect(res.message).toContain("Não foi possível enviar");
  });

  it("retorna erro explícito se a chamada ao Resend lançar erro de rede", async () => {
    process.env.RESEND_API_KEY = "re_test_key";
    vi.spyOn(globalThis, "fetch").mockRejectedValueOnce(new Error("Network error"));

    const formData = new FormData();
    formData.set("name", "José Oliveira");
    formData.set("email", "jose@example.com");
    formData.set("phone", "(87) 99999-0000");
    formData.set("message", "Solicito orientação sobre benefício assistencial BPC/LOAS.");
    formData.set("lgpdConsent", "on");

    const res = await sendEmail({}, formData);
    expect(res.success).toBe(false);
  });

  it("bloqueia envio no formulário e pré-triagem após exceder o rate limit", async () => {
    for (let i = 0; i < 5; i++) {
      const fd = new FormData();
      fd.set("name", "Carlos Souza");
      fd.set("area", "Direito Previdenciário");
      const ok = await startWhatsAppTriage({}, fd);
      expect(ok.success).toBe(true);
    }

    const blockedTriage = new FormData();
    blockedTriage.set("name", "Carlos Souza");
    blockedTriage.set("area", "Direito Previdenciário");
    const res = await startWhatsAppTriage({}, blockedTriage);
    expect(res.success).toBe(false);
    expect(res.whatsappUrl).toBeUndefined();
    expect(res.message).toContain("Aguarde");
  });

  it("bloqueia pré-triagem de WhatsApp caso o honeypot seja acionado sem revelar o número", async () => {
    const formData = new FormData();
    formData.set("website", "http://bot.test");
    formData.set("name", "Robô");
    formData.set("area", "Direito Previdenciário");

    const res = await startWhatsAppTriage({}, formData);
    expect(res.success).toBe(false);
    expect(res.whatsappUrl).toBeUndefined();
  });

  it("gera link de WhatsApp estruturado somente após validação humana", async () => {
    const formData = new FormData();
    formData.set("name", "Carlos Souza");
    formData.set("area", "Direito Previdenciário");
    formData.set("summary", "Dúvida sobre aposentadoria por idade");

    const res = await startWhatsAppTriage({}, formData);
    expect(res.success).toBe(true);
    expect(res.whatsappUrl).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    expect(decodeURIComponent(res.whatsappUrl ?? "")).toContain("Carlos Souza");
  });

  it("aplica limite de requisições por janela de tempo (rate limit)", () => {
    for (let i = 0; i < 3; i++) {
      expect(checkRateLimit("ip-teste", 3, 60_000).allowed).toBe(true);
    }
    const blocked = checkRateLimit("ip-teste", 3, 60_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);
  });
});
