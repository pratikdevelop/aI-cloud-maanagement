import React, { useState, useMemo } from 'react';
import ResourceList from '../components/ResourceList';
import ResourceDetailsModal from '../components/ResourceDetailsModal';
import { useData } from '../context/DataContext';
import { CloudResource } from '../types';

const ResourcesPage: React.FC = () => {
    const { resources, searchTerm } = useData();
    const [selectedResource, setSelectedResource] = useState<CloudResource | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleResourceSelect = (resource: CloudResource) => {
        setSelectedResource(resource);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        // Delay clearing resource to allow for fade-out animation
        setTimeout(() => setSelectedResource(null), 300);
    };

    const filteredResources = useMemo(() => {
        if (!searchTerm) {
            return resources;
        }
        const lowercasedFilter = searchTerm.toLowerCase();
        return resources.filter(resource => {
            const hasTagMatch = resource.tags ? Object.entries(resource.tags).some(
                ([key, value]) => key.toLowerCase().includes(lowercasedFilter) || value.toLowerCase().includes(lowercasedFilter)
            ) : false;

            return (
                resource.name.toLowerCase().includes(lowercasedFilter) ||
                resource.type.toLowerCase().includes(lowercasedFilter) ||
                hasTagMatch
            );
        });
    }, [resources, searchTerm]);

    return (
        <>
            <ResourceDetailsModal 
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                resource={selectedResource}
            />
            <div className="animate-fade-in">
                <h2 className="text-2xl font-semibold text-white mb-4">Cloud Resource Inventory</h2>
                <p className="text-gray-400 mb-6">
                    An overview of all your provisioned resources. Click a row for more details.
                </p>
                {filteredResources.length > 0 ? (
                    <ResourceList resources={filteredResources} onResourceSelect={handleResourceSelect} />
                ) : (
                    <div className="text-center py-16 bg-gray-800 border border-gray-700/50 rounded-xl">
                        <h3 className="text-xl font-semibold text-white">No Resources Found</h3>
                        <p className="text-gray-400 mt-2">Your search for "{searchTerm}" did not match any resources.</p>
                    </div>
                )}
            </div>
        </>
    );
};

export default ResourcesPage;