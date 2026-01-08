"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { aiTools } from "@/lib/mockDatabase";

export default function ToolDetail() {
  const params = useParams();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const toolId = params.id as string;
  const tool = aiTools.find(t => t.id === toolId);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/auth/login");
      return;
    }
    setUser(JSON.parse(userData));
  }, [router]);

  if (!tool || !user) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  const canAccess = true;

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
        <nav className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold hover:text-blue-200">
             AI Hub
          </Link>
          <Link
            href="/dashboard"
            className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition font-semibold"
          >
            Back to Dashboard
          </Link>
        </nav>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="text-6xl mb-4">{tool.icon}</div>
              <h1 className="text-4xl font-bold mb-2">{tool.name}</h1>
              <p className="text-gray-600 text-lg">{tool.description}</p>
            </div>
            <div className="text-right">
              <span className="text-xs bg-blue-100 text-blue-800 px-3 py-1 rounded-full font-semibold">
                {tool.provider}
              </span>
            </div>
          </div>

          <div className="border-t pt-6">
            <h2 className="text-2xl font-bold mb-4">Features</h2>
            <ul className="list-disc list-inside space-y-2">
              {tool.features.map((feature, idx) => (
                <li key={idx} className="text-gray-700">
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8">
            {canAccess ? (
              <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 rounded-lg hover:shadow-lg transition text-lg">
                Open {tool.name}
              </button>
            ) : (
              <button className="w-full bg-gray-400 text-white font-bold py-3 rounded-lg cursor-not-allowed text-lg">
                Upgrade to {tool.requiredTier.toUpperCase()} to Access
              </button>
            )}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-4">Integration Details</h2>
          <div className="space-y-4">
            <div>
              <p className="font-semibold text-gray-700">Category:</p>
              <p className="text-gray-600">{tool.category}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Required Tier:</p>
              <p className="text-gray-600">{tool.requiredTier.toUpperCase()}</p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Status:</p>
              <p className="text-green-600"> Active and Available</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
