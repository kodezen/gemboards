import React from 'react';
import { __ } from '@wordpress/i18n';
import { Tabs } from '@chakra-ui/react';

const TabContent = ({ tabValue }) => {

    const tabContentStyles = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minH: '244px',
        width: '100%',
        padding: '16px',
        flexShrink: 0,
    }

    const getContent = () => {
        switch (tabValue) {
            case 'upcoming':
                return __('Upcoming tasks will be displayed here.', 'zenboards');
            case 'overdue':
                return __('Overdue tasks will be displayed here.', 'zenboards');
            case 'completed':
                return __('Completed tasks will be displayed here.', 'zenboards');
            case 'others':
                return __('Other tasks will be displayed here.', 'zenboards');
            default:
                return __('Upcoming tasks will be displayed here.', 'zenboards');
        }
    };

    return (
        <Tabs.Content value={tabValue} {...tabContentStyles}>
            {getContent()}
        </Tabs.Content>
    );
};

export default TabContent;