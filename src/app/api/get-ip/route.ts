import { type NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // Lấy IP từ các headers khác nhau
    const forwarded = request.headers.get("x-forwarded-for");
    const realIp = request.headers.get("x-real-ip");
    const cfConnectingIp = request.headers.get("cf-connecting-ip"); // Cloudflare
    const xClientIp = request.headers.get("x-client-ip");

    // Lấy IP từ connection (fallback)
    const connectionIp = '';

    // Ưu tiên các header theo thứ tự
    const clientIp =
      cfConnectingIp ||
      realIp ||
      (forwarded ? forwarded.split(",")[0].trim() : null) ||
      xClientIp ||
      connectionIp ||
      "Unknown";

    // Thông tin chi tiết về các headers
    const ipInfo = {
      clientIp,
      headers: {
        "x-forwarded-for": forwarded,
        "x-real-ip": realIp,
        "cf-connecting-ip": cfConnectingIp,
        "x-client-ip": xClientIp,
        "connection-ip": connectionIp,
      },
      userAgent: request.headers.get("user-agent"),
      timestamp: new Date().toISOString(),
    };

    return NextResponse.json(ipInfo);
  } catch (error) {
    return NextResponse.json({ error: "Failed to get IP information" }, { status: 500 });
  }
}
