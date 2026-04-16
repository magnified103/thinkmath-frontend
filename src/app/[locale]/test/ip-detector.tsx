"use client";

import { useEffect, useState } from "react";

type IPInfo = {
  clientIp: string;
  headers: {
    "x-forwarded-for": string | null;
    "x-real-ip": string | null;
    "cf-connecting-ip": string | null;
    "x-client-ip": string | null;
    "connection-ip": string | null;
  };
  userAgent: string | null;
  timestamp: string;
};

export function IPDetector() {
  const [ipInfo, setIpInfo] = useState<IPInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const fetchIP = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/get-ip");
      if (!response.ok) {
        throw new Error("Failed to fetch IP information");
      }
      const data = await response.json();
      setIpInfo(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const getIPType = (ip: string) => {
    if (ip === "Unknown") {
      return "unknown";
    }
    if (ip.includes("::1") || ip === "127.0.0.1") {
      return "localhost";
    }
    if (ip.includes(":")) {
      return "ipv6";
    }
    return "ipv4";
  };

  const getIPTypeColor = (type: string) => {
    switch (type) {
      case "ipv4":
        return "bg-green-100 text-green-700 border-green-200";
      case "ipv6":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "localhost":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  useEffect(() => {
    fetchIP();
  }, []);

  return (
    <div className="mx-auto max-w-2xl p-6">
      <div className="rounded-lg border border-gray-200 bg-white shadow-lg">
        {/* Header */}
        <div className="border-b border-gray-200 p-6">
          <h1 className="mb-2 text-2xl font-bold text-gray-900">🌐 IP Address Detector</h1>
          <p className="text-gray-600">Test việc lấy địa chỉ IP người dùng từ Next.js server</p>
        </div>

        {/* Content */}
        <div className="space-y-6 p-6">
          {/* Refresh Button */}
          <button
            type="button"
            onClick={fetchIP}
            disabled={loading}
            className="rounded-md bg-blue-600 px-4 py-2 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "🔄 Đang lấy..." : "🔄 Refresh IP"}
          </button>

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 p-4">
              <p className="text-sm text-red-800">
                ❌
                {error}
              </p>
            </div>
          )}

          {/* IP Info */}
          {ipInfo && (
            <div className="space-y-6">
              {/* Main IP Display */}
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="mb-1 text-sm text-gray-600">🖥️ Client IP Address</p>
                    <p className="font-mono text-2xl font-bold text-gray-900">{ipInfo.clientIp}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${getIPTypeColor(getIPType(ipInfo.clientIp))}`}
                    >
                      {getIPType(ipInfo.clientIp).toUpperCase()}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(ipInfo.clientIp)}
                      className="rounded-md border border-gray-300 bg-white px-3 py-1 text-sm transition-colors hover:bg-gray-50"
                    >
                      {copied ? "✅ Copied!" : "📋 Copy"}
                    </button>
                  </div>
                </div>
              </div>

              {/* Headers Details */}
              <div>
                <h3 className="mb-3 text-lg font-semibold text-gray-900">📋 Chi tiết Headers</h3>
                <div className="space-y-2">
                  {Object.entries(ipInfo.headers).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between rounded-md border border-gray-200 bg-gray-50 p-3"
                    >
                      <span className="font-mono text-sm font-medium text-gray-600">{key}</span>
                      <span className="font-mono text-sm text-gray-900">
                        {value || <span className="italic text-gray-400">null</span>}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span>🕒</span>
                  <span>
                    Timestamp:
                    {new Date(ipInfo.timestamp).toLocaleString("vi-VN")}
                  </span>
                </div>

                {ipInfo.userAgent && (
                  <div className="rounded-md border border-gray-200 bg-gray-50 p-3">
                    <p className="mb-2 text-sm text-gray-600">🌐 User Agent:</p>
                    <p className="break-all font-mono text-xs leading-relaxed text-gray-800">{ipInfo.userAgent}</p>
                  </div>
                )}
              </div>

              {/* Info Box */}
              <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                <h4 className="mb-3 font-semibold text-blue-800">ℹ️ Thông tin Headers:</h4>
                <div className="space-y-2 text-sm text-blue-700">
                  <div>
                    <strong>x-forwarded-for:</strong>
                    {' '}
                    IP từ proxy/load balancer
                  </div>
                  <div>
                    <strong>x-real-ip:</strong>
                    {' '}
                    IP thực từ reverse proxy
                  </div>
                  <div>
                    <strong>cf-connecting-ip:</strong>
                    {' '}
                    IP từ Cloudflare
                  </div>
                  <div>
                    <strong>connection-ip:</strong>
                    {' '}
                    IP từ connection trực tiếp
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
