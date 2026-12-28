import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This app does not use Server Actions. Bots send fake Next-Action requests,
// and Next.js logs "Failed to find Server Action". Reject them early.
export function proxy(request: NextRequest) {
  if (request.headers.get("next-action")) {
    return new NextResponse("Not Found", { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/:path*",
};
