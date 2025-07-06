import React from 'react';
import { Box } from '@chakra-ui/react';
import TaskCard from '@ZComponents/Card/TaskCard';
import EmptyState from '@ZComponents/EmptyState';

const UpcomingTab = ({ tasks }) => {
    console.log({ tasks });
    return (
        <Box
            p={12}
            textAlign="center"
        >
            {

                tasks?.length === 0 ? (
                    <EmptyState
                        label="No tasks"
                        message="First add task"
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