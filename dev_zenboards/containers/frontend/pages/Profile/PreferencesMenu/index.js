import React from 'react';
import { __ } from '@wordpress/i18n';
import {
    Box,
    Text,
} from '@chakra-ui/react';
import CheckBoxAndSwitch from '@ZBComponents/CheckBoxAndSwitch';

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
                    {__("Task Notification", 'zenboards')}
                </Text>
                <Text
                    fontSize="sm"
                    color="gray.600"
                    mb='10px'>
                    {__("Subscribe for notifications for cards you create", 'zenboards')}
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
                            label={__('Watch created tasks', 'zenboards')}
                        />
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                            {__("Subscribe for notifications for cards you create", 'zenboards')}
                        </Text>
                    </Box>
                    <Box
                        mt='24px'>
                        <CheckBoxAndSwitch
                            label={__('Watch on commenting', 'zenboards')}
                        />
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                            {__("Subscribe for notifications for cards you create", 'zenboards')}
                        </Text>
                    </Box>
                    <Box
                        mt='24px'
                    >
                        <CheckBoxAndSwitch
                            label={__('Removed from a task', 'zenboards')}
                        />
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                            {__("You are removed from a task.", 'zenboards')}
                        </Text>
                    </Box>
                    <Box
                        mt='24px'
                    >
                        <CheckBoxAndSwitch
                            label={__('Task Archived', 'zenboards')}
                        />
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                            {__("Tasks you are watching are archived.", 'zenboards')}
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
                        {__("Task Notification", 'zenboards')}
                    </Text>
                    <Text
                        fontSize="sm"
                        color="gray.600"
                        mt='4px'
                    >
                        {__("Subscribe for notifications for cards you create", 'zenboards')}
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
                            label={__('Watch created tasks', 'zenboards')}
                        />
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                            {__("Subscribe for notifications for cards you create", 'zenboards')}
                        </Text>
                    </Box>
                    <Box mt='24px'>
                        <CheckBoxAndSwitch
                            label={__('Watch created tasks', 'zenboards')}
                        />
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                            {__("Subscribe for notifications for cards you create", 'zenboards')}
                        </Text>
                    </Box>
                </Box>
            </Box>
        </>
    );
};
export default Preferences;