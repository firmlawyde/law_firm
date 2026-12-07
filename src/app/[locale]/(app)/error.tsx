"use client";

import React from "react";
import { useParams } from "next/navigation";
import { DeniedState } from "@/components/app/denied-state";
import { ErrorState } from "@/components/app/error-state";

export default function AppErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string; code?: string };
  reset: () => void;
}) {
  const params = useParams();
  const locale = (params?.locale === "en" ? "en" : "fr") as "fr" | "en";

  const isForbidden =
    error?.name === "ForbiddenError" ||
    error?.code === "FORBIDDEN" ||
    error?.message?.includes("Permission denied") ||
    error?.message?.includes("Accès refusé") ||
    error?.message?.includes("autorisé");

  if (isForbidden) {
    return (
      <div className="max-w-3xl mx-auto py-8">
        <DeniedState
          locale={locale}
          backHref={`/${locale}/dashboard`}
          title={
            locale === "en"
              ? "Restricted Professional Access"
              : "Accès restreint par habilitation ou secret professionnel"
          }
          description={
            locale === "en"
              ? "Your current role does not hold the required permission for this module (Cameroon Law No. 2024/017). Sign in with a Partner / Lawyer account to access legal files, or request a temporary Exceptional Access Grant if you are a Technical Administrator."
              : "Votre rôle actuel ne dispose pas des permissions requises pour consulter ce module (protection du secret professionnel — Loi n° 2024/017). Connectez-vous avec un compte Associé ou Avocat pour accéder aux dossiers, ou sollicitez un Accès Exceptionnel temporaire si vous êtes Administrateur Technique."
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      <ErrorState
        title={
          locale === "en"
            ? "An unexpected error occurred"
            : "Une erreur inattendue est survenue"
        }
        description={error?.message}
        onRetry={reset}
      />
    </div>
  );
}
