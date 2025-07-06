import { Box, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import TaskCard from '@ZComponents/Card/TaskCard';
import EmptyState from '@ZComponents/EmptyState';
import React from 'react';
const OverDueTab = ({tasks}) => {
    return (
         <Box
            p={12}
            textAlign="center"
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