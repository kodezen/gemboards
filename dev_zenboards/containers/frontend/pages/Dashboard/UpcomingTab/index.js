import React from 'react';
import { Box } from '@chakra-ui/react';
import TaskCard from '@ZComponents/Card/TaskCard';
import './styles.scss';
const task_schema = [
    {
        id: 1,
        board_name: "ECM",
        column_title: "To Do",
        card_title: "Task 1",
        card_id: 34,
        priority: "High",
        due_date: "N/A",
        assignee: [
            {
                id: 1,
                name: "John Doe",
                avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd",
            },
        ],
    },
    {
        id: 2,
        board_name: "aBlocks",
        column_title: "Completed",
        card_title: "Dom Optimize Countdown Block",
        card_id: 35,
        priority: "High",
        due_date: "N/A",
        assignee: [
            {
                id: 2,
                name: "Jane Smith",
                avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd",
            },
        ],
    },
];

const UpcomingTab = () => {
    return (
        <Box
        className="zenboards-task-card-list"
        width="100%"
        borderWidth="1px"
        borderRadius="4px">
            {task_schema.map((task) => (
                <TaskCard key={task.id} {...task} />
            ))}
        </Box>
    );
};

export default UpcomingTab;