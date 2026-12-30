import { createHash } from "node:crypto";
import { get, put } from "@vercel/blob";

// Guarda as propostas de /proposta para o link ficar curto.
// O navegador cifra tudo antes de enviar; a chave fica depois do # do link e nunca chega aqui.
// {id}: proposta, gravada uma vez por quem tem a chave de acesso. {id}-s: assinatura do cliente, gravada uma vez.
const OWNER = "24394d02e3271f2899930c13141a0630a191ac539280d17cc99686aadf25dee0"; // SHA-256 da chave de acesso
const MAX = 30_000;
const ID = /^[0-9a-f]{32}$/;

type Context = { params: Promise<{ id: string }> };

const reply = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
const ready = () => Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);
const read = async (name: string) => {
  const r = await get(`propostas/${name}`, { access: "private", useCache: false });
  return r?.statusCode === 200 ? new Response(r.stream).text() : null;
};

export async function GET(_: Request, { params }: Context) {
  const { id } = await params;
  if (!ID.test(id)) return reply({ error: "id" }, 400);
  if (!ready()) return reply({ error: "storage" }, 503);
  const [d, k] = await Promise.all([read(id), read(`${id}-s`)]);
  return d ? reply({ d, k }) : reply({ error: "not found" }, 404);
}

export async function POST(request: Request, { params }: Context) {
  const { id } = await params;
  if (!ID.test(id)) return reply({ error: "id" }, 400);
  const body = await request.text();
  if (body.length > MAX || !/^[\w-]{20,}$/.test(body)) return reply({ error: "body" }, 400);

  const key = request.headers.get("x-chave");
  const owner = key !== null && createHash("sha256").update(key).digest("hex") === OWNER;
  if (key !== null && !owner) return reply({ error: "key" }, 403);
  if (!ready()) return reply({ error: "storage" }, 503);

  // Sem a chave, só dá para assinar uma proposta que já existe
  const name = owner ? id : `${id}-s`;
  if (!owner && !(await read(id))) return reply({ error: "not found" }, 404);
  if (await read(name)) return reply({ error: "exists" }, 409);
  try {
    await put(`propostas/${name}`, body, { access: "private", contentType: "text/plain", allowOverwrite: false });
  } catch (error) {
    if (await read(name)) return reply({ error: "exists" }, 409);
    throw error;
  }
  return reply({ ok: true }, 201);
}
