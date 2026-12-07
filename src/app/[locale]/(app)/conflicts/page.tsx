import React from "react";
import { getServerSession } from "@/server/auth/session";
import { listConflictChecks } from "@/server/services/conflict-service";
import { isForbiddenError } from "@/server/auth/errors";
import { DeniedState } from "@/components/app/denied-state";
import { ConflictsClient } from "./conflicts-client";
import { redirect } from "next/navigation";

export default async function ConflictsPage({
  params,
}: {
  params: { locale: string };
}) {
  const session = await getServerSession();
  const locale = params.locale === "en" ? "en" : "fr";

  if (!session) {
    redirect(`/${locale}/login`);
  }

  let result: Awaited<ReturnType<typeof listConflictChecks>>;
  try {
    result = await listConflictChecks({ page: 1, pageSize: 20 }, session);
  } catch (err) {
    if (isForbiddenError(err)) {
      return <DeniedState locale={locale} backHref={`/${locale}/dashboard`} />;
    }
    throw err;
  }

  return (
    <ConflictsClient
      initialChecks={result.checks as any}
      currentUserRole={session.user.roleKey}
    />
  );
}

