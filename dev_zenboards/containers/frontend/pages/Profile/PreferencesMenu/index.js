import React from 'react';
import { __ } from '@wordpress/i18n';
import {
    Box,
    Text,
    Switch,
} from '@chakra-ui/react';
import './styles.scss';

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
                        <Switch.Root
                            width='100%'
                            display="flex"
                            alignItems="flex-start"
                            justifyContent="space-between" >
                            <Switch.HiddenInput />
                            <Switch.Label>
                                 {__("Watch created tasks", 'zenboards')}
                            </Switch.Label>
                            <Switch.Control />
                        </Switch.Root>
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                             {__("Subscribe for notifications for cards you create", 'zenboards')}
                        </Text>
                    </Box>
                    <Box
                        mt='24px'>
                        <Switch.Root
                            width='100%'
                            display="flex"
                            alignItems="flex-start"
                            justifyContent="space-between" >
                            <Switch.HiddenInput />
                            <Switch.Label>
                                 {__("Watch on commenting", 'zenboards')}
                            </Switch.Label>
                            <Switch.Control />
                        </Switch.Root>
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
                        <Switch.Root
                            width='100%'
                            display="flex"
                            alignItems="flex-start"
                            justifyContent="space-between" >
                            <Switch.HiddenInput />
                            <Switch.Label>
                                 {__(" Removed from a task", 'zenboards')}
                            </Switch.Label>
                            <Switch.Control />
                        </Switch.Root>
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
                        <Switch.Root
                            width='100%'
                            display="flex"
                            alignItems="flex-start"
                            justifyContent="space-between" >
                            <Switch.HiddenInput />
                            <Switch.Label>
                                 {__("Task Archived", 'zenboards')}
                            </Switch.Label>
                            <Switch.Control />
                        </Switch.Root>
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
                        <Switch.Root
                            width='100%'
                            display="flex"
                            alignItems="flex-start"
                            justifyContent="space-between" >
                            <Switch.HiddenInput />
                            <Switch.Label>
                                 {__("Watch created tasks", 'zenboards')}
                            </Switch.Label>
                            <Switch.Control />
                        </Switch.Root>
                        <Text
                            fontSize="sm"
                            color="gray.500"
                        >
                             {__("Subscribe for notifications for cards you create", 'zenboards')}
                        </Text>
                    </Box>
                    <Box mt='24px'>
                        <Switch.Root
                            width='100%'
                            display="flex"
                            alignItems="flex-start"
                            justifyContent="space-between" >
                            <Switch.HiddenInput />
                            <Switch.Label>
                                  {__("Watch created tasks", 'zenboards')}
                            </Switch.Label>
                            <Switch.Control />
                        </Switch.Root>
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