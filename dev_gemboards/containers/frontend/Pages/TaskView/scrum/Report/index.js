import React from 'react';
import Burndown from './Burndown';
import Velocity from './Velocity';
import { __ } from '@wordpress/i18n';
import GemBoardCustomTabs from '@GemBoardsComponents/GemBoardCustomTabs';

const Report = () => {
    const tabs = [
        {
            label: __('Burndown', 'zencommunity'),
            value: 'burndown',
            content: <Burndown />,
        },
        {
            label: __('Velocity', 'zencommunity'),
            value: 'velocity',
            content: <Velocity />,
        },
    ];

    return (
        <>
            <GemBoardCustomTabs
                tabs={tabs}
                defaultTab="burndown"
                suffix="sprint-report"
            />
        </>
    );
};

export default Report;
