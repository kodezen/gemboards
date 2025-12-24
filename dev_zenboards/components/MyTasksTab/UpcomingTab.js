import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box } from '@chakra-ui/react';
import TaskCard from '@ZBComponents/Card/TaskCard';
import NoData from '@ZBComponents/NoData';
import { IoSearchOutline } from 'react-icons/io5';

const UpcomingTab = ({ tasks }) => {
    return (
        <Box
            className="zenboards-task-card-list"
            width="100%"
            border="1px solid var(--zenboards-border-color)"
            borderRadius="4px"
        >
            {tasks?.length === 0 ? (
                <NoData
                    title={__('No tasks found', 'zenboards')}
                    subTitle={__('Please add task to see upcoming task data.', 'zenboards')}
                    icon={IoSearchOutline}
                />
            ) : (
                tasks?.map((task) => (
                    <TaskCard
                        key={task.id}
                        {...task}
                    />
                ))
            )}
        </Box>
    );
};

export default UpcomingTab;
