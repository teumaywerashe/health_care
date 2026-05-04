"use client";

import { useState, useEffect } from "react";
import { decryptKey } from "@/lib/utils";

/**
 * Hook to check if the current user has admin access via passkey.
 */
export function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const encryptedKey = localStorage.getItem("accessKey");
    if (encryptedKey) {
      const decrypted = decryptKey(encryptedKey);
      setIsAuthenticated(decrypted === process.env.NEXT_PUBLIC_ADMIN_PASSKEY);
    }
    setIsChecking(false);
  }, []);

  const logout = () => {
    localStorage.removeItem("accessKey");
    setIsAuthenticated(false);
  };

  return { isAuthenticated, isChecking, logout };
}
