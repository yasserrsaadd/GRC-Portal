import { notFound } from 'next/navigation';
import RiskForm from '../_components/riskForm';

const page = async ({
  params,
  searchParams,
}: {
  params: Promise<{ riskId: string }>;
  searchParams: Promise<{ type?: string }>;
}) => {
  const { riskId } = await params;
  const { type } = await searchParams;

  const mode: 'view' | 'edit' | 'add' | null =
    type === 'view' ? 'view' : type === 'edit' ? 'edit' : riskId === 'add-risk-form' ? 'add' : null;

  if (!mode) {
    notFound();
  }

  return <RiskForm mode={mode} riskId={riskId} />;
};

export default page;
