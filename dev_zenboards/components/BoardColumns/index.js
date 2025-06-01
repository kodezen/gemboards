import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Icon, Text } from '@chakra-ui/react';
import './styles.scss';
import ColumnCard from '@ZComponents/Card/ColumnCard';

const BoardColumns = ({
    title = __('New Column', 'zenboards'),
    cards = [],
}) => {

    title = title.toUpperCase();
    return (
        <Box
            border="1px solid"
            borderColor="gray.200"
            borderRadius="md"
            p="12px"
            display="flex"
            flexDirection="column"
            gap="8px"
            width="256px"
            bg="#F6F7F8"
        >
            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
            >
                <Text
                    fontSize="14px"
                    fontWeight="600"
                    color="var(--zenboards-text-color)"
                >
                    {title}
                </Text>
                <Box display="flex" gap="8px" alignItems="center">
                    <Box
                        cursor="pointer"
                        as="svg"
                        viewBox="0 0 32.055 32.055"
                        boxSize="10px"
                        fill="currentColor"
                        color="var(--zenboards-text-color)"
                    >
                        <path d="M3.968,12.061C1.775,12.061,0,13.835,0,16.027c0,2.192,1.773,3.967,3.968,3.967c2.189,0,3.966-1.772,3.966-3.967C7.934,13.835,6.157,12.061,3.968,12.061z M16.233,12.061c-2.188,0-3.968,1.773-3.968,3.965c0,2.192,1.778,3.967,3.968,3.967s3.97-1.772,3.97-3.967C20.201,13.835,18.423,12.061,16.233,12.061z M28.09,12.061c-2.192,0-3.969,1.774-3.969,3.967c0,2.19,1.774,3.965,3.969,3.965c2.188,0,3.965-1.772,3.965-3.965S30.278,12.061,28.09,12.061z" />

                    </Box>
                    <Box
                        cursor="pointer"
                        as="svg"
                        viewBox="0 0 24 24"
                        boxSize="24px"
                        fill="currentColor"
                        xmlns="http://www.w3.org/2000/svg"
                        color="var(--zenboards-text-color)"
                    >
                        <path d="M6 12H18" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                        <path d="M12 18V6" stroke="#13191B" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                    </Box>
                </Box>
            </Box>

            <Box
                display="flex"
                flexDirection="column"
                gap="12px"
            >
                {cards.length > 0 && cards.map((card, index) => (
                    <ColumnCard key={index}
                        title={card.title}
                        date_time={card.date_time}
                        assignee={card.assignee}  
                    />
                ))}
            </Box>

            <Box
                display="flex"
                gap="8px"
                alignItems="center"
                minW="36px"
                minH="36px"
                cursor="pointer"
            >
                <Box
                    cursor="pointer"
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
                    {__('Add Task', 'zenboards')}
                </Text>
            </Box>
        </Box>
    );
};

export default BoardColumns;