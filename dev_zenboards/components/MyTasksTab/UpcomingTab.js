import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box } from '@chakra-ui/react';
import TaskCard from '@ZComponents/Card/TaskCard';
import EmptyState from '@ZComponents/EmptyState';

const UpcomingTab = ({ tasks }) => {
    return (
        <Box
            p={12}
            textAlign="center"
        >
            {
                tasks?.length === 0 ? (
                    <EmptyState
                        label={__('No Upcoming tasks found', 'zenboards')}
                        message={__('First add task and try again', 'zenboards')}
                    />
                ) : (
                    tasks?.map((task) => (
                        <TaskCard
                            key={task.id}
                            {...task}
                        />
                    )
                    )
                )
            }

        </Box>
    );
};

export default UpcomingTab;