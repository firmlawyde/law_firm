import React from "react";
import { getServerSession } from "@/server/auth/session";
import { listParties } from "@/server/services/party-service";
import { isForbiddenError } from "@/server/auth/errors";
import { DeniedState } from "@/components/app/denied-state";
import { PartiesClient } from "./parties-client";
import { redirect } from "next/navigation";

export default async function PartiesPage({
  params,
}: {
  params: { locale: string };
}) {
  const session = await getServerSession();
  const locale = params.locale === "en" ? "en" : "fr";

  if (!session) {
    redirect(`/${locale}/login`);
  }

  let result: Awaited<ReturnType<typeof listParties>>;
  try {
    result = await listParties(
      {
        page: 1,
        pageSize: 100,
        includeDeleted: true,
      },
      session
    );
  } catch (err) {
    if (isForbiddenError(err)) {
      return <DeniedState locale={locale} backHref={`/${locale}/dashboard`} />;
    }
    throw err;
  }

  return (
    <PartiesClient
      initialParties={result.parties as any}
      currentUserRole={session.user.roleKey}
    />
  );
}
