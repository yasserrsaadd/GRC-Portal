import type { ApiSupplier, InvitationStatus, Status, Supplier } from "./types";


export function mapInvitationToStatus(inv: InvitationStatus): Status {
    switch (inv) {
        case "Pending":
        case "Sent":
            return "Sent";
        case "Accepted":
            return "Received";
        case "Declined":
        case "Bounced":
        case "Failed":
        case "Canceled":
        default:
            return "Ready";
    }
}


export function normalizeSupplier(row: ApiSupplier): Supplier {
    const emissionsCandidate =
        typeof row.actual_emission === "number"
            ? row.actual_emission
            : typeof row.ai_emission === "number"
                ? row.ai_emission
                : 0;

    const emissions = Number.isFinite(emissionsCandidate) ? emissionsCandidate : 0;


    return {
        id: row.id,
        name: row.name,
        contact: row.email,
        region: row.region,
        sector: row.sector,
        status: mapInvitationToStatus(row.invitation_status),
        emissions,
    };
}


export function normalizeSuppliers(
    rows: ReadonlyArray<ApiSupplier>
): ReadonlyArray<Supplier> {
    return rows.map(normalizeSupplier);
}
