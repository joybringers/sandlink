import { NextRequest, NextResponse } from "next/server";
import { verifySession } from "@/lib/auth";

type Rule = { prefix: string; role: string; loginPath: string };

const RULES: Rule[] = [
  { prefix: "/order",         role: "BUYER",  loginPath: "/sign-in" },
  { prefix: "/account",       role: "BUYER",  loginPath: "/sign-in" },
  { prefix: "/notifications", role: "BUYER",  loginPath: "/sign-in" },
  { prefix: "/seller",        role: "SELLER", loginPath: "/seller/sign-in" },
  { prefix: "/driver",        role: "DRIVER", loginPath: "/driver/sign-in" },
  { prefix: "/admin",         role: "ADMIN",  loginPath: "/sign-in" },
];

// Paths that are always public even if they start with a protected prefix
const PUBLIC_SUFFIXES = ["/sign-in", "/sign-up", "/otp"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  for (const rule of RULES) {
    if (!pathname.startsWith(rule.prefix)) continue;

    // Allow public auth pages under protected prefixes (e.g. /seller/sign-in)
    if (PUBLIC_SUFFIXES.some((s) => pathname.includes(s))) continue;

    const token = req.cookies.get("sandlink_session")?.value;
    const session = token ? await verifySession(token) : null;

    if (!session || session.role !== rule.role) {
      const url = req.nextUrl.clone();
      url.pathname = rule.loginPath;
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/order/:path*",
    "/account",
    "/notifications",
    "/seller/:path*",
    "/driver/:path*",
    "/admin/:path*",
  ],
};
