'use client';

import * as React from 'react';
import { Interaction } from '@/lib/types/stakeholder.types';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/common';
import {
  INPUT_CLASS,
  SELECT_CONTENT_CLASS,
  SELECT_ITEM_CLASS,
  SELECT_TRIGGER_CLASS,
} from '../../utils/styles';
import { useAlert } from '@/context/alert-context';
import { impactStyles, priorityStyles, statusStyles } from '../../utils/styles';

// API client using environment variables
const API_URL = process.env.NEXT_PUBLIC_S3_URL;
const AUTH_TOKEN = process.env.NEXT_PUBLIC_TOKEN;

interface InteractionDetailsProps {
  data: Interaction | null;
  onClose: () => void;
}

function InteractionDetails({ data, onClose }: InteractionDetailsProps) {
  const { addAlert } = useAlert();
  const [isUpdating, setisUpdating] = React.useState(false);
  const [updateData, setUpdateData] = React.useState({
    status: data?.status || '',
    message: '',
  });

  if (!data) return null;

  const handleStatusChange = (value: string) => {
    setUpdateData((prev) => ({ ...prev, status: value }));
  };

  const handleMessageChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setUpdateData((prev) => ({ ...prev, message: e.target.value }));
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setisUpdating(true);

    try {
      const response = await fetch(`${API_URL}/stakeholder-interactions/${data.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${AUTH_TOKEN}`,
        },
        body: JSON.stringify({ status: updateData.status }),
      });

      if (response.ok) {
        addAlert({
          type: 'success',
          title: 'Success',
          description: 'Interaction status updated successfully',
        });
        onClose();
      } else {
        let errorMessage = 'Failed to update interaction';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch {}
        addAlert({
          type: 'error',
          title: 'Update Error',
          description: errorMessage,
        });
      }
    } catch (error) {
      addAlert({
        type: 'error',
        title: 'Network Error',
        description: 'An error occurred while updating the interaction. Please try again later.',
      });
    } finally {
      setisUpdating(false);
    }
  };

  const statusOptions = [
    { value: 'reported', label: 'Reported' },
    { value: 'under-review', label: 'Under Review' },
    { value: 'investigating', label: 'Investigating' },
    { value: 'resolving', label: 'Resolving' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'closed', label: 'Closed' },
  ];

  return (
    <div className="max-h-[70vh] overflow-y-auto p-2">
      <div className="mb-4 flex gap-2">
        Status:
        <span
          className={`capitalize px-6 py-1 rounded-full text-sm font-semibold w-fit ${statusStyles[data.status] || 'bg-gray-100 text-gray-800'}`}
        >
          {data.status.includes('under-review') ? data.status.replace('-', ' ') : data.status}
        </span>
      </div>

      {/* Main Details Section */}
      <div className="space-y-5">
        {/* Interaction Title */}
        <div className="flex flex-col gap-1 shadow p-2 rounded border border-subtle">
          <Label className="text-secondery">Title:</Label>
          <div className="font-semibold text-xl">{data.title}</div>
        </div>

        {/* Description */}
        <div className="flex flex-col gap-2 shadow p-2 rounded border border-subtle">
          <Label className="text-secondery">Interaction Description:</Label>
          <div className="">{data.description}</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2 shadow p-2 rounded border border-subtle">
            <Label className="text-secondery">Type:</Label>
            <div className="capitalize">{data.type.replaceAll('-', ' ')}</div>
          </div>
          <div className="flex flex-col gap-2 shadow p-2 rounded border border-subtle">
            <Label className="text-secondery">Category:</Label>
            <div className="capitalize">{data.category.replaceAll('-', ' ')}</div>
          </div>
          <div className="flex flex-col gap-2 shadow p-2 rounded border border-subtle">
            <Label className="text-secondery">Priority:</Label>
            <span
              className={`capitalize w-fit px-6 py-1 rounded-full text-sm font-semibold ${priorityStyles[data.priority] || 'bg-gray-100 text-gray-800'}`}
            >
              {data.priority}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2 shadow p-2 rounded border border-subtle">
            <Label className="text-secondery">Impact Level:</Label>
            <span
              className={`capitalize px-6 py-1 rounded-full text-sm font-semibold w-fit ${impactStyles[data.impact] || 'bg-gray-100 text-gray-800'}`}
            >
              {data.impact}
            </span>
          </div>
          <div className="flex flex-col gap-2 shadow p-2 rounded border border-subtle">
            <Label className="text-secondery">Relationship:</Label>
            <div className="capitalize">{data.relationship}</div>
          </div>
          <div className="flex flex-col gap-2 shadow p-2 rounded border border-subtle">
            <Label className="text-secondery">Team:</Label>
            <div className="capitalize">{data.team.replaceAll('-', ' ')}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-2 shadow p-2 rounded border border-subtle">
            <Label className="text-secondery mb-2">Regulatory:</Label>
            <div className="capitalize">
              <span className="px-6 py-1 text-white  rounded-full bg-[#218D39] uppercase">
                {data.regulatory}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2 shadow p-2 rounded border border-subtle">
            <Label className="text-secondery">Location:</Label>
            <div className="capitalize">{data.location ? data.location : '-'}</div>
          </div>
          <div className="flex flex-col gap-2 shadow p-2 rounded border border-subtle">
            <Label className="text-secondery">Date:</Label>
            <div className="capitalize">
              {data.createdAt ? new Date(data.createdAt).toISOString().split('T')[0] : 'N/A'}
            </div>
          </div>
        </div>

        {/* Reporter Details */}
        <div className="flex flex-col gap-3 pt-4 shadow p-2 rounded border border-subtle">
          <Label className="text-secondery">Reporter:</Label>
          {data.reporter && (data.reporter.name || data.reporter.email || data.reporter.phone) ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-col gap-2">
                <Label className="text-secondery">Name:</Label>
                <div className="capitalize">{data.reporter.name || 'N/A'}</div>
              </div>
              <div className="flex flex-col gap-2">
                <Label className="text-secondery">Email Address:</Label>
                <div>{data.reporter.email || 'N/A'}</div>
              </div>
              <div className="flex flex-col gap-2">
                <Label className="text-secondery">Phone Number:</Label>
                <div>{data.reporter.phone || 'N/A'}</div>
              </div>
            </div>
          ) : (
            <div className={INPUT_CLASS}>Anonymous</div>
          )}
        </div>

        {/* Involved Persons */}
        <div className="flex flex-col gap-2 border border-subtle pt-4 shadow p-2 rounded">
          <Label className="text-secondery">Involved Persons:</Label>
          {data.involvedPersons && data.involvedPersons.length > 0 ? (
            data.involvedPersons.map((person, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-2">
                <div className="flex flex-col gap-2">
                  <Label className="text-secondery">Name:</Label>
                  <div className="capitalize">{person.name || 'N/A'}</div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-secondery">Email:</Label>
                  <div className={INPUT_CLASS}>{person.email || 'N/A'}</div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-secondery">Role:</Label>
                  <div className={INPUT_CLASS}>{person.role || 'N/A'}</div>
                </div>
                <div className="flex flex-col gap-2">
                  <Label className="text-secondery">Phone:</Label>
                  <div className={INPUT_CLASS}>{person.phone || 'N/A'}</div>
                </div>
              </div>
            ))
          ) : (
            <div className={INPUT_CLASS}>No involved persons</div>
          )}
        </div>

        {/* Update Form */}
        <form onSubmit={handleUpdate} className="flex flex-col gap-4 border-subtle pt-4">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_30%] gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="message" className="text-secondery">
                Message:
              </Label>
              <Textarea
                id="message"
                name="message"
                value={updateData.message}
                onChange={handleMessageChange}
                placeholder="Write your message"
                disabled={isUpdating}
                className="border-subtle focus-visible:ring-1 focus-visible:ring-accent min-h-[30px] p-2 resize-none dark:border-strong"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="status" className="text-secondery">
                Update Status:
              </Label>
              <Select
                name="status"
                value={updateData.status}
                onValueChange={handleStatusChange}
                disabled={isUpdating}
                required
              >
                <SelectTrigger className={SELECT_TRIGGER_CLASS}>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent className={SELECT_CONTENT_CLASS}>
                  {statusOptions.map((option) => (
                    <SelectItem
                      key={option.value}
                      value={option.value}
                      className={SELECT_ITEM_CLASS}
                    >
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex justify-between">
            <Button type="button" variant="outlined" onClick={onClose} disabled={isUpdating}>
              Cancel
            </Button>
            <Button type="submit" variant="PRIMARY" disabled={isUpdating}>
              {isUpdating ? 'Updating...' : 'Update'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default InteractionDetails;
