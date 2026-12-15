import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { spawn, type ChildProcess } from "node:child_process";
import net from "node:net";
import path from "node:path";

function getAvailablePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const address = srv.address();
      if (!address || typeof address === "string") {
        srv.close(() => reject(new Error("Não foi possível obter uma porta livre.")));
        return;
      }
      const { port } = address;
      srv.close((err) => (err ? reject(err) : resolve(port)));
    });
  });
}

async function waitForServer(url: string, proc: ChildProcess, timeoutMs = 20_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (proc.exitCode !== null) {
      throw new Error(`Servidor encerrou prematuramente com código ${proc.exitCode}`);
    }
    try {
      const res = await fetch(url);
      if (res.status > 0) return;
    } catch {
      // Servidor ainda inicializando
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Servidor não respondeu em ${url} dentro de ${timeoutMs}ms`);
}

function stopServer(proc: ChildProcess | undefined): Promise<void> {
  if (!proc || proc.exitCode !== null) return Promise.resolve();
  return new Promise((resolve) => {
    const forceKillTimer = setTimeout(() => {
      if (proc.exitCode === null) proc.kill("SIGKILL");
    }, 5_000);

    proc.once("exit", () => {
      clearTimeout(forceKillTimer);
      resolve();
    });
    proc.kill("SIGTERM");
  });
}

describe("Smoke test de produção", () => {
  let server: ChildProcess | undefined;
  let baseUrl = "";

  beforeAll(async () => {
    const port = await getAvailablePort();
    baseUrl = `http://127.0.0.1:${port}`;
    const nextBin = path.resolve(process.cwd(), "node_modules/.bin/next");

    server = spawn(nextBin, ["start", "-p", String(port), "-H", "127.0.0.1"], {
      cwd: process.cwd(),
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, NODE_ENV: "production" },
    });

    await waitForServer(baseUrl, server);
  });

  afterAll(async () => {
    await stopServer(server);
  });

  it('retorna 200 na página inicial, exibe "Joel Lima Advocacia", OAB e protege o link cru de WhatsApp', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toContain("Joel Lima Advocacia");
    expect(html).toContain("OAB/PE 57.976");
    expect(html).toContain('id="areas-de-atuacao"');
    expect(html).toContain("Publicações");
    expect(html).toContain("/images/icon-joel-preto-arredondado.ico");
    expect(html).not.toContain("wa.me/5587999615807");
    expect(html).not.toContain("(87) 9 9961-5807");
    expect(response.headers.get("content-security-policy")).toContain("default-src 'self'");
    expect(response.headers.get("x-content-type-options")).toBe("nosniff");
    expect(response.headers.get("x-frame-options")).toBe("DENY");
  });

  it("renderiza todas as páginas internas com status 200 e metadados próprios", async () => {
    const routes = [
      { path: "/quem-somos", expectedTitle: "Quem Somos" },
      { path: "/contato", expectedTitle: "Canais de Atendimento" },
      { path: "/blog", expectedTitle: "Blog e Artigos Jurídicos" },
      { path: "/blog/revisao-da-vida-toda-2026", expectedTitle: "Revisão da Vida Toda" },
      { path: "/politica-de-privacidade", expectedTitle: "Política de Privacidade" },
    ];

    for (const route of routes) {
      const res = await fetch(`${baseUrl}${route.path}`);
      const html = await res.text();
      expect(res.status).toBe(200);
      expect(html).toContain(route.expectedTitle);
    }
  });

  it("inclui todas as rotas e artigos no sitemap.xml", async () => {
    const response = await fetch(`${baseUrl}/sitemap.xml`);
    const xml = await response.text();

    expect(response.status).toBe(200);
    expect(xml).toContain("/quem-somos");
    expect(xml).toContain("/blog/revisao-da-vida-toda-2026");
    expect(xml).toContain("/politica-de-privacidade");
  });

  it("retorna 404 personalizado para um endereço que não existe", async () => {
    const response = await fetch(`${baseUrl}/endereco-que-nao-existe-404`);
    const html = await response.text();

    expect(response.status).toBe(404);
    expect(html).toContain("Página não encontrada");
  });
});
