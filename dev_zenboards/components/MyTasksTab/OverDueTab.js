import { Box, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import TaskCard from '@ZBComponents/Card/TaskCard';
import EmptyState from '@ZBComponents/EmptyState';
import React from 'react';

const OverDueTab = ({ tasks }) => {
    return (
        <Box
            className="zenboards-task-card-list"
            width="100%"
            borderWidth="1px"
            borderRadius="4px"
        >
            {
                tasks?.length === 0 ? (
                    <EmptyState
                        label={__('No Over due tasks found', 'zenboards')}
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
export default OverDueTab;