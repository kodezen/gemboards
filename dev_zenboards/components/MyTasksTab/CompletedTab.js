import React from 'react';
import { Box } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import EmptyState from '@ZBComponents/EmptyState';
import TaskCard from '@ZBComponents/Card/TaskCard';

const CompletedTab = ({ tasks }) => {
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
                        label={__('No Completed tasks found', 'zenboards')}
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
export default CompletedTab;