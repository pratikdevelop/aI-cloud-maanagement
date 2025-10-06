import React from 'react';
import OptimizationDashboard from '../components/OptimizationDashboard';
import { useData } from '../context/DataContext';

const OptimizationPage: React.FC = () => {
    const { costRecommendations } = useData();

    return <OptimizationDashboard recommendations={costRecommendations} />;
};

export default OptimizationPage;