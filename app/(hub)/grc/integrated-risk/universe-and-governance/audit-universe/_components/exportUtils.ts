import * as XLSX from 'xlsx';
import type { AuditEntity } from './types';

interface ConfigField {
  id: string;
  name: string;
  enabled: boolean;
}

export function exportToExcel(
  data: AuditEntity[], 
  configFields: ConfigField[], 
  filename: string = 'Audit_Universe_Export'
) {
  // Transform data for Excel dynamically based on configFields
  const excelData = data.map((item) => {
    const row: Record<string, any> = {
      'Entity ID': item.entityId,
      'Auditable Entity': item.entity,
    };

    // Add dynamic configured fields
    configFields.forEach(field => {
      row[field.name] = item.configuredFields?.[field.name] || 'N/A';
    });

    // Add remaining static fields
    row['Linked Risks'] = item.linkedRisks.join(', ');
    row['Risk Level'] = item.riskLevel;
    row['Last Audit'] = item.lastAudit;
    row['Next Due'] = item.nextDue;
    row['Coverage Status'] = item.coverageStatus;

    return row;
  });

  // Create worksheet
  const worksheet = XLSX.utils.json_to_sheet(excelData);

  // Calculate column widths dynamically
  const columnWidths = [
    { wch: 12 },  // Entity ID
    { wch: 30 },  // Auditable Entity
    ...configFields.map(() => ({ wch: 20 })), // Dynamic fields
    { wch: 40 },  // Linked Risks
    { wch: 12 },  // Risk Level
    { wch: 15 },  // Last Audit
    { wch: 15 },  // Next Due
    { wch: 18 },  // Coverage Status
  ];
  worksheet['!cols'] = columnWidths;

  // Create workbook
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Audit Universe');

  // Generate filename with timestamp
  const timestamp = new Date().toISOString().split('T')[0];
  const fullFilename = `${filename}_${timestamp}.xlsx`;

  // Export file
  XLSX.writeFile(workbook, fullFilename);
}
