import * as XLSX from 'xlsx';
import type { AuditEntity } from './types';

export function exportToExcel(data: AuditEntity[], filename: string = 'Audit_Universe_Export') {
  // Transform data for Excel
  const excelData = data.map((item) => ({
    'ID': item.id,
    'Entity': item.entity,
    'Process': item.process,
    'Business Unit': item.businessUnit,
    'Location': item.location,
    'Department': item.department || 'N/A',
    'Linked Risks': item.linkedRisks.join(', '),
    'Risk Level': item.riskLevel,
    'Last Audit': item.lastAudit,
    'Next Due': item.nextDue,
    'Coverage Status': item.coverageStatus,
  }));

  // Create worksheet
  const worksheet = XLSX.utils.json_to_sheet(excelData);

  // Set column widths
  const columnWidths = [
    { wch: 10 },  // ID
    { wch: 30 },  // Entity
    { wch: 20 },  // Process
    { wch: 20 },  // Business Unit
    { wch: 20 },  // Location
    { wch: 20 },  // Department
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
