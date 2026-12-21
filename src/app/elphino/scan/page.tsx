import { redirect } from "next/navigation";

type PageProps = { searchParams: Promise<{ theme?: string; code?: string }> };

/** Landing route printed in the QR code on every Elphino theme tag. */
export default async function ScanPage({ searchParams }: PageProps) {
  const { theme } = await searchParams;
  redirect(`/elphino/puzzle?scan=1${theme ? `&theme=${encodeURIComponent(theme)}` : ""}#try`);
}
