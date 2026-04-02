import { UNIVERSITIES } from "@/data/universities";
import { ProfileView } from "@/components/university/profile-view";

export function generateStaticParams() {
  return UNIVERSITIES.map((u) => ({ slug: u.name }));
}

export default async function UniversityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const name = decodeURIComponent(slug);
  return <ProfileView initialName={name} />;
}
