'use client';

import mammoth from 'mammoth';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/common';
import { MultiSelect } from '@/components/Multiselect';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAlert } from '@/context/alert-context';
import { INPUT_CLASS } from '../../utils/styles';

const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;
const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_URL;

interface SendInvitationsProps {
  surveyLink: { url: string } | null;
}

function SendInvitations({ surveyLink }: SendInvitationsProps) {
  const { addAlert } = useAlert();
  const [surveyLinkValue, setSurveyLinkValue] = useState(surveyLink?.url || '');
  const [companyEmails, setCompanyEmails] = useState([]);
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);
  const [emails, setEmails] = useState('');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [message, setMessage] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const extractEmailsFromText = (text: string): string[] => {
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
    const matches = text.match(emailRegex) || [];

    return [...new Set(matches)].sort();
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const fileExtension = file.name.split('.').pop()?.toLowerCase();
    let extractedText = '';

    try {
      switch (fileExtension) {
        case 'txt':
          extractedText = await file.text();
          break;
        case 'csv':
          extractedText = await file.text();
          break;
        case 'docx': {
          const arrayBuffer = await file.arrayBuffer();
          const result = await mammoth.extractRawText({ arrayBuffer });
          extractedText = result.value;
          break;
        }
        default:
          addAlert({
            type: 'error',
            title: 'Unsupported file type',
            description: 'Please upload a .txt, .csv, or .docx file',
          });
          return;
      }

      const extractedEmails = extractEmailsFromText(extractedText);
      if (extractedEmails.length === 0) {
        addAlert({
          type: 'error',
          title: 'No emails found',
          description: 'No emails were found in the file.',
        });
        return;
      }

      setEmails(extractedEmails.join(', '));
      event.target.value = '';
    } catch (error) {
      console.error('Error reading file:', error);
      addAlert({
        type: 'error',
        title: 'Read error',
        description: 'An error occurred while reading the file. Please try again.',
      });
    }
  };

  const handleExtractButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleSendInvitations = async () => {
    // Validate required fields
    if (!senderName || !senderEmail || !companyName || !surveyLinkValue) {
      addAlert({
        type: 'error',
        title: 'Validation Error',
        description:
          'Please fill in all required fields: Sender Name, Sender Email, Company Name, and Survey Link.',
      });
      return;
    }

    // Parse recipient emails
    const recipientEmails = emails
      .split(',')
      .map((email) => email.trim())
      .filter((email) => email);
    const allRecipients = [...recipientEmails, ...selectedEmails].filter(Boolean);
    if (allRecipients.length === 0) {
      addAlert({
        type: 'error',
        title: 'No Recipients',
        description:
          'Please provide at least one recipient email (via manual entry, file upload, or company employees selection).',
      });
      return;
    }

    const payload = {
      name: senderName,
      senderEmail,
      companyName,
      message: message || '',
      link: surveyLinkValue,
      destination: allRecipients,
    };

    try {
      const response = await fetch(`${API_URL}/support/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Reset form on success
      setSenderName('');
      setSenderEmail('');
      setCompanyName('');
      setMessage('');
      setEmails('');
      setSelectedEmails([]);
      setSurveyLinkValue('');

      addAlert({
        type: 'success',
        title: 'Success',
        description: `Emails sent successfully to ${allRecipients.length} recipients!`,
      });
      console.log('Emails sent successfully:', response);
    } catch (error) {
      console.error('Error sending emails:', error);
      addAlert({
        type: 'error',
        title: 'Error',
        description: 'Failed to send emails. Please try again.',
      });
    }
  };

  useEffect(() => {
    async function fetchCompanyEmails() {
      const response = await fetch(`${AUTH_URL}/organizations/current/users?limit=1000`, {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
      });
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      const data = await response.json();

      setCompanyEmails(
        data.users.map((user: any) => ({
          label: user.name,
          value: user.email,
        })),
      );
    }
    fetchCompanyEmails();
  }, []);

  useEffect(() => {
    if (surveyLink?.url) {
      setSurveyLinkValue(surveyLink.url);
    }
  }, [surveyLink]);

  const isSendButtonDisabled = !(senderName && senderEmail && companyName && surveyLinkValue);

  return (
    <div className="p-5 border border-subtle rounded-sm shadow-sm">
      <h2 className="text-xl font-bold mb-6">Send Email Invitations</h2>

      <p className="text-sm text-secondery mb-6">
        Send personalized survey invitations to your recipients via email.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="flex-1 space-y-2">
          <Label htmlFor="sender-name">Sender Name</Label>
          <Input
            id="sender-name"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Enter your name"
            className={INPUT_CLASS}
          />
        </div>

        <div className="flex-1 space-y-2">
          <Label htmlFor="sender-email">Sender Email</Label>
          <Input
            id="sender-email"
            type="email"
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            placeholder="Enter sender email"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="flex-1 space-y-2">
          <Label htmlFor="company-name">Company Name</Label>
          <Input
            id="company-name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Enter company name"
            className={INPUT_CLASS}
          />
        </div>

        <div className="flex-1 space-y-2">
          <Label htmlFor="message">Message</Label>
          <Input
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Enter custom message"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <Label htmlFor="survey-link">Survey Link</Label>
        <Input
          id="survey-link"
          value={surveyLinkValue}
          onChange={(e) => setSurveyLinkValue(e.target.value)}
          placeholder="Enter the survey link (or generate from previous step)"
          className={INPUT_CLASS}
        />
      </div>

      <div className="space-y-2 mb-4">
        <Label htmlFor="company-emails">Invite Company Employees</Label>
        <MultiSelect
          data={companyEmails}
          value={selectedEmails}
          onChange={setSelectedEmails}
          placeholder="Select employees to invite"
        />
      </div>

      <div className="mb-4">
        <input
          type="file"
          accept=".txt,.csv,.docx"
          className="hidden"
          id="file-upload"
          ref={fileInputRef}
          onChange={handleFileUpload}
        />
        <Button variant="PRIMARY" className="mb-2" onClick={handleExtractButtonClick}>
          Extract Emails From File
        </Button>
        <p className='text-muted text-sm'>Supported formats: .txt, .docx, .csv</p>
      </div>

      <div className="space-y-2 mb-6">
        <Label htmlFor="emails">Recipient Emails</Label>
        <Input
          id="emails"
          value={emails}
          onChange={(e) => setEmails(e.target.value)}
          placeholder="email1@example.com, email2@example.com"
          className={INPUT_CLASS}
        />
        <p className="text-xs text-secondery">Enter emails separated by commas (optional).</p>
      </div>

      <Button
        className={`mb-4 ${isSendButtonDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        variant="PRIMARY"
        onClick={handleSendInvitations}
        disabled={isSendButtonDisabled}
      >
        Send Invitations
      </Button>
    </div>
  );
}

export default SendInvitations;
