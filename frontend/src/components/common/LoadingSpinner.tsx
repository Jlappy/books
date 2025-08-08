// src/components/common/LoadingSpinner.tsx
import React from 'react';
import './LoadingSpinner.scss'; // Import file CSS

const LoadingSpinner: React.FC = () => {
    return (
        <div className="spinner-container">
            <div className="loading-spinner"></div>
        </div>
    );
};

export default LoadingSpinner;