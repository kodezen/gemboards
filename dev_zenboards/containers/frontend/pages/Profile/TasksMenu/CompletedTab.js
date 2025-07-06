import React from 'react';
import { Box} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import EmptyState from '@ZComponents/EmptyState';
import TaskCard from '@ZComponents/Card/TaskCard';

const CompletedTab = ({tasks}) => {
    return (
       <Box
            p={12}
            textAlign="center"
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