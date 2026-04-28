import { NextResponse } from "next/server";
import xmlrpc from "xmlrpc";

const client = xmlrpc.createClient({ host: "localhost", port: 8080, path: "/RPC2" });

function callRpc(method: string, params: unknown[]): Promise<unknown> {
  return new Promise((resolve, reject) => {
    client.methodCall(method, params, (err: Error | null, value: unknown) => {
      if (err) reject(err);
      else resolve(value);
    });
  });
}

export async function GET() {
  try {
    const result = await callRpc("personne.listerPersonne", []);
    return NextResponse.json({ success: true, data: result });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { id, nom, prenom, dateNaissance, adresse, telephone } = body;
    const result = await callRpc("personne.ajouterPersonne", [
      Number(id), nom, prenom, dateNaissance, adresse, telephone,
    ]);
    return NextResponse.json({ success: true, data: result });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}
