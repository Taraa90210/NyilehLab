import { NextRequest, NextResponse } from "next/server";
import { tokenSah, NAMA_COOKIE } from "@/lib/token";

export async function proxy(req: NextRequest) {
  const token = req.cookies.get(NAMA_COOKIE)?.value;
  if (!(await tokenSah(token))) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("dari", req.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
