import React from 'react';
import { Box } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import TaskCard from '@GemBoardsComponents/Card/TaskCard';
import NoData from '@GemBoardsComponents/NoData';
import { IoSearchOutline } from 'react-icons/io5';

const OverDueTab = ({ tasks }) => {
    return (
        <Box
            className="gemboards-task-card-list"
            width="100%"
            border="1px solid var(--gemboards-border-color)"
            borderRadius="4px"
        >
            {tasks?.length === 0 ? (
                <NoData
                    title={__('No date found', 'gemboards')}
                    subTitle={__('Please add task to see upcoming task data.', 'gemboards')}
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

export default OverDueTab;
