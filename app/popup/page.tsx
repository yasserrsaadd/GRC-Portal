// pages/example.tsx
'use client';

import { usePopupStore } from '@/lib/stores/popupStore';
import { Popup } from '@/components/popup/Popup';

export default function ExamplePage() {
  const { openPopup } = usePopupStore();

  const handleOpenPopup = () => {
    openPopup(
      <>
        <Popup.Body>Are you sure you want to delete this item?</Popup.Body>
        <Popup.Footer>
          <Popup.RejectButton>Cancel</Popup.RejectButton>
          <Popup.AcceptButton variant="danger" onClick={handleOpenConfirmation}>
            Delete
          </Popup.AcceptButton>
        </Popup.Footer>
      </>,
      {
        title: 'Confirm deletion',
        type: 'confirmation',
        onAccept: async () => {
          return { success: true };
        },
        onReject: () => {
          /* optional */
        },
        stackBehavior: 'stack',
        persistent: true,
      },
    );
  };

  const handleOpenConfirmation = () => {
    const popupId = openPopup(
      <>
        <Popup.Body>Profile saved successfully.</Popup.Body>
        <Popup.Footer>
          <Popup.AcceptButton onClick={handleOpenPopup}>OK</Popup.AcceptButton>
        </Popup.Footer>
      </>,
      { title: 'Success', type: 'modal', size: 'sm', persistent: true },
    );
    if (!popupId) {
      alert('Cannot open more popups: maximum limit reached.');
    }
  };

  return (
    <div>
      <button onClick={handleOpenPopup} className="bg-blue-500 text-white px-4 py-2 rounded">
        Open Modal
      </button>
      <button
        onClick={handleOpenConfirmation}
        className="bg-green-500 text-white px-4 py-2 rounded ml-4"
      >
        Open Confirmation
      </button>
    </div>
  );
}
