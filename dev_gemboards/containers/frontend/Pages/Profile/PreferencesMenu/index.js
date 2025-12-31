import React from 'react';
import { __ } from '@wordpress/i18n';
import {
    Box,
    Text,
} from '@chakra-ui/react';
import CheckBoxAndSwitch from '@GemBoardsComponents/CheckBoxAndSwitch';

const Preferences = () => {
    return (
        <>
            <Box>
                <Text
                    fontWeight="semibold"
                    fontSize="md"
                    mb={2}
                    color="gray.800"
                >
                    {__("Task Notification", 'gemboards')}
                </Text>
                <Text
                    fontSize="sm"
                    color="gray.600"
                    mb='10px'>
                    {__("Subscribe for notifications for cards you create", 'gemboards')}
                </Text>
                <Box
                    bg='white'
                    flex={1}
                    mr={4}
                    gap='24px'
                    p={6}
                >
                    <Box>
                        <CheckBoxAndSwitch
                            label={__('Watch created tasks', 'gemboards')}
                        />
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                            {__("Subscribe for notifications for cards you create", 'gemboards')}
                        </Text>
                    </Box>
                    <Box
                        mt='24px'>
                        <CheckBoxAndSwitch
                            label={__('Watch on commenting', 'gemboards')}
                        />
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                            {__("Subscribe for notifications for cards you create", 'gemboards')}
                        </Text>
                    </Box>
                    <Box
                        mt='24px'
                    >
                        <CheckBoxAndSwitch
                            label={__('Removed from a task', 'gemboards')}
                        />
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                            {__("You are removed from a task.", 'gemboards')}
                        </Text>
                    </Box>
                    <Box
                        mt='24px'
                    >
                        <CheckBoxAndSwitch
                            label={__('Task Archived', 'gemboards')}
                        />
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                            {__("Tasks you are watching are archived.", 'gemboards')}
                        </Text>
                    </Box>
                </Box>
            </Box>
            <Box>
                <Box
                    mt='8px'
                    mb='4px'
                >
                    <Text
                        fontWeight="semibold"
                        fontSize="md"
                        mb={2}
                        color="gray.800"
                    >
                        {__("Task Notification", 'gemboards')}
                    </Text>
                    <Text
                        fontSize="sm"
                        color="gray.600"
                        mt='4px'
                    >
                        {__("Subscribe for notifications for cards you create", 'gemboards')}
                    </Text>
                </Box>

                <Box
                    bg='white'
                    flex={1}
                    mr={4}
                    gap='24px'
                    p={6}
                    mt='8px'
                >
                    <Box>
                        <CheckBoxAndSwitch
                            label={__('Watch created tasks', 'gemboards')}
                        />
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                            {__("Subscribe for notifications for cards you create", 'gemboards')}
                        </Text>
                    </Box>
                    <Box mt='24px'>
                        <CheckBoxAndSwitch
                            label={__('Watch created tasks', 'gemboards')}
                        />
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                            {__("Subscribe for notifications for cards you create", 'gemboards')}
                        </Text>
                    </Box>
                </Box>
            </Box>
        </>
    );
};
export default Preferences;