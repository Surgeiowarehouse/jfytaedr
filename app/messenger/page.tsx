import type { Metadata } from "next";
import { Messenger } from "@/components/messenger";
import { INVITATIONS } from "@/lib/chat";

export const metadata: Metadata = {
  title: "Личное обращение",
  robots: { index: false, follow: false },
};

export default async function MessengerPage({
  searchParams,
}: {
  searchParams: Promise<{ invitation?: string }>;
}) {
  const params = await searchParams;
  const invitation =
    typeof params.invitation === "string" &&
    Object.hasOwn(INVITATIONS, params.invitation)
      ? INVITATIONS[params.invitation]
      : null;
  return <Messenger invitation={invitation} />;
}
