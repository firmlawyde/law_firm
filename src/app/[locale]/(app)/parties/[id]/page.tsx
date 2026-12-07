import React from "react";
import { notFound, redirect } from "next/navigation";
import { getServerSession } from "@/server/auth/session";
import { getPartyById } from "@/server/services/party-service";
import { isForbiddenError } from "@/server/auth/errors";
import { DeniedState } from "@/components/app/denied-state";
import { PartyDetailClient } from "./party-detail-client";

export default async function PartyDetailPage({
  params,
}: {
  params: { locale: string; id: string };
}) {
  const session = await getServerSession();
  const locale = params.locale === "en" ? "en" : "fr";

  if (!session) {
    redirect(`/${locale}/login`);
  }

  let party: Awaited<ReturnType<typeof getPartyById>>;
  try {
    party = await getPartyById(params.id, session);
  } catch (err) {
    if (isForbiddenError(err)) {
      return <DeniedState locale={locale} backHref={`/${locale}/dashboard`} />;
    }
    throw err;
  }
  if (!party) {
    notFound();
  }

  return (
    <PartyDetailClient
      party={party}
      currentUserRole={session.user.roleKey}
    />
  );
}
