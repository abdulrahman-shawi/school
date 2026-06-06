"use client";

import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center space-y-4 p-8">
        <ShieldAlert className="w-16 h-16 text-red-600 mx-auto" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Access Denied
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          You do not have permission to access this page.
        </p>
        <Link
          href="/login"
          className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Go to Login
        </Link>
      </div>
    </div>
  );
}
