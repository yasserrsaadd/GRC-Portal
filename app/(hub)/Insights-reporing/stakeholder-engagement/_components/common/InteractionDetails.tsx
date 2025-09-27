import { Interaction } from "@/lib/types/stakeholder.types";

interface InteractionDetailsProps {
  data: Interaction | null
  onClose: () => void
}

function InteractionDetails({ data, onClose }: InteractionDetailsProps) {
  if (!data) return null;
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Interaction</h3>
      <p><strong>UID:</strong> S-{String(data.id).padStart(3, '0')}</p>
      <p><strong>Title:</strong> {data.title}</p>
      <p><strong>Category:</strong> {data.category}</p>
      <p><strong>Status:</strong> {data.status}</p>
      <p><strong>Priority:</strong> {data.priority}</p>
      <p><strong>Impact:</strong> {data.impact}</p>
      <p><strong>Team:</strong> {data.team}</p>
      <p><strong>Location:</strong> {data.location}</p>
      <p><strong>Regulatory:</strong> {data.regulatory}</p>
      <p><strong>Date:</strong> {data.createdAt}</p>

    </div>
  )
}

export default InteractionDetails