import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Container, For, Stack, Text } from '@chakra-ui/react';
import BoardColumns from '@ZComponents/BoardColumns';
import './styles.scss';

const BoardsColumns = [
    {
      title: __("To Do", "zenboards"),
      cards: [
        {
          id: 'card_1',
          title: __("Task 1", "zenboards"),
          date_time: {
            startDate: "2021-01-01",
            endDate: "2021-01-05",
            time: "23:40",
          },
          assignee: __("John Doe", "zenboards"),
        },
        {
          id: 'card_2',
          title: __("Task 2", "zenboards"),
          date_time: {
            startDate: "2021-01-03",
            endDate: "2021-01-07",
            time: "16:20",
          },
          assignee: __("John Doe", "zenboards"),
        },
        {
          id: 'card_3',
          title: __("Task 3", "zenboards"),
          date_time: {
            startDate: "2021-01-02",
            endDate: "2021-01-08",
            time: "22:40",
          },
          assignee: __("John Doe", "zenboards"),
        },
      ],
    },
    {
      title: __("In Progress", "zenboards"),
      cards: [
        {
          id: 'card_4',
          title: __("Task 1", "zenboards"),
          date_time: {
            startDate: "2021-01-04",
            endDate: "2021-01-10",
            time: "16:55",
          },
          assignee: __("John Doe", "zenboards"),
        },
      ],
    },
    {
      title: __("Done", "zenboards"),
      cards: [],
    },
  ];
  
const BoardPage = () => {
    const [isLoading, setIsLoading] = useState(false);

    return (
        <Container
            px="2"
            padding="12px"
            display="flex"
            gap="12px"
            alignItems="flex-start"
            bg="#ffffff"
            minH="100vh"
        >
            {BoardsColumns.map((column, index) => (
                <BoardColumns key={index} title={column.title} cards={column.cards} />
            ))}

            <Box
                cursor="pointer"
                display="flex"
                gap="8px"
                alignItems="center"
                justifyContent="center"
                bg="#F6F7F8"
                borderRadius="4px"
                border="1px solid"
                borderColor="gray.200"
                p="2px"
                width="200px"
            >
                <Box
                    as="svg"
                    viewBox="0 0 24 24"
                    boxSize="32px"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                    color="var(--zenboards-text-color)"
                >
                    <path d="M6 12H18" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    <path d="M12 18V6" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                </Box>
                <Text
                    fontSize="14px"
                    fontWeight="600"
                    color="var(--zenboards-text-color)"
                >
                    {__('Add Another State', 'zenboards')}
                </Text>

            </Box>
        </Container>
    );
};

export default BoardPage;