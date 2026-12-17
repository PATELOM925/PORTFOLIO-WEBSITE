import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

export function GET(request: Request) {
  return NextResponse.redirect(new URL(siteConfig.resumePath, request.url), 302);
}
