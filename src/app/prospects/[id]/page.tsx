import { prospects } from '@/lib/data/jp-list-2026';
import { ProspectDetailClient } from './client';

export function generateStaticParams() {
  return prospects.map((p) => ({ id: p.id }));
}

export default async function ProspectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ProspectDetailClient prospectId={id} />;
}
