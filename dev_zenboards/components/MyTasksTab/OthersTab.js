import { __ } from '@wordpress/i18n';
import React from 'react';
import { Box } from '@chakra-ui/react';
import TaskCard from '@ZBComponents/Card/TaskCard';
import EmptyState from '@ZBComponents/EmptyState';

const OthersTab = ({ tasks }) => {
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
                        label={__('No others tasks found', 'zenboards')}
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
export default OthersTab;