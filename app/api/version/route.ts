import { NextResponse } from "next/server";
import { APP_VERSION, BUILD_ID } from "@/lib/version";

export const dynamic = "force-dynamic";

// Versión del despliegue vivo. El cliente lo compara con la suya para saber si
// hay una versión nueva y ofrecer recargar.
export async function GET() {
  return NextResponse.json(
    { version: APP_VERSION, build: BUILD_ID },
    { headers: { "Cache-Control": "no-store" } },
  );
}
