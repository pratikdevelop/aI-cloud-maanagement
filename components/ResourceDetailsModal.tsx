import React, { useEffect } from 'react';
import { CloudResource } from '../types';

interface ResourceDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  resource: CloudResource | null;
}

// A helper component for displaying rows of data in the modal
const DetailRow: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
    <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-700/50 last:border-b-0">
        <dt className="text-sm font-medium text-gray-400">{label}</dt>
        <dd className="text-sm text-white col-span-2 break-words">{value}</dd>
    </div>
);

const ResourceDetailsModal: React.FC<ResourceDetailsModalProps> = ({ isOpen, onClose, resource }) => {
  useEffect(() => {
    // Close modal on 'Escape' key press
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  if (!isOpen || !resource) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-75 z-50 flex justify-center items-center p-4 animate-fade-in-fast"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-gray-800 border border-gray-700 rounded-xl shadow-xl p-6 w-full max-w-2xl transform animate-fade-in-scale"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal content
      >
        <div className="flex justify-between items-center border-b border-gray-700 pb-4 mb-4">
          <h3 className="text-xl font-semibold text-white">
            Resource Details: <span className="text-blue-400">{resource.name}</span>
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Close modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        <dl>
            <DetailRow label="Resource ID" value={<code className="text-sm bg-gray-900/50 text-yellow-300 px-2 py-1 rounded">{resource.id}</code>} />
            <DetailRow label="Provider" value={resource.provider} />
            <DetailRow label="Type" value={resource.type} />
            <DetailRow label="Region" value={resource.region} />
            <DetailRow label="Status" value={
                <span className={`capitalize px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                    resource.status === 'running' ? 'bg-green-500/10 text-green-400' :
                    resource.status === 'stopped' ? 'bg-yellow-500/10 text-yellow-400' :
                    'bg-gray-500/10 text-gray-400'
                }`}>
                    {resource.status}
                </span>
            } />
            <DetailRow label="Monthly Cost" value={`$${resource.costPerMonth.toFixed(2)}`} />
            <DetailRow label="Created At" value={new Date(resource.createdAt).toLocaleString()} />
             {resource.tags && Object.keys(resource.tags).length > 0 && (
                <DetailRow label="Tags" value={
                    <div className="flex flex-wrap gap-2">
                        {Object.entries(resource.tags).map(([key, value]) => (
                            <span key={key} className="bg-gray-700 text-gray-300 text-xs font-medium px-2.5 py-1 rounded-full">
                                {key}: {value}
                            </span>
                        ))}
                    </div>
                } />
            )}
        </dl>

        <div className="mt-6 pt-4 border-t border-gray-700 text-right">
            <button
                onClick={onClose}
                className="bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500"
            >
                Close
            </button>
        </div>
      </div>
    </div>
  );
};

// Add animations to the document head to be used by the modal
const style = document.createElement('style');
style.id = 'modal-animation-styles';
if (!document.getElementById(style.id)) {
    style.innerHTML = `
        @keyframes fade-in-fast {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        .animate-fade-in-fast {
            animation: fade-in-fast 0.2s ease-out forwards;
        }
        @keyframes fade-in-scale {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-scale {
            animation: fade-in-scale 0.2s ease-out forwards;
        }
    `;
    document.head.appendChild(style);
}

export default ResourceDetailsModal;