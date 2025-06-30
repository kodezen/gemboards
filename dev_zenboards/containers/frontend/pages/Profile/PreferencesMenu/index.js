import React, { useState } from 'react';
import {
    Box,
    Heading,
    Text,
    Switch,
} from '@chakra-ui/react';
import './styles.scss';

const Preferences = () => {
    const [notifications, setNotifications] = useState({
        watchCreated: true,
        watchCommenting: true,
        removedFromTask: true,
        taskArchived: true,
        watchCreated2: true,
        watchCreated3: true
    })

    const handleNotificationToggle = (key) => {
        setNotifications(prev => ({
            ...prev,
            [key]: !prev[key]
        }))
    }
    return (
        <>
            <Box>
                <Text fontWeight="semibold" fontSize="md" mb={2} color="gray.800">Task Notification</Text>
                <Text fontSize="sm" color="gray.600" mb='10px'>
                    Subscribe for notifications for cards you create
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

                            <Switch.Label>Watch created tasks</Switch.Label>
                            <Switch.Control />

                        </Switch.Root>
                        <Text fontSize="sm" color="gray.500">
                            Subscribe for notifications for cards you create
                        </Text>
                    </Box>
                    <Box mt='24px'>
                        <Switch.Root
                            width='100%'
                            display="flex"
                            alignItems="flex-start"
                            justifyContent="space-between" >
                            <Switch.HiddenInput />

                            <Switch.Label>Watch on commenting</Switch.Label>
                            <Switch.Control />

                        </Switch.Root>
                        <Text fontSize="sm" color="gray.500">
                            Subscribe for notifications for a task if you comment or reply on it
                        </Text>
                    </Box>
                    <Box mt='24px'>
                        <Switch.Root
                            width='100%'
                            display="flex"
                            alignItems="flex-start"
                            justifyContent="space-between" >
                            <Switch.HiddenInput />

                            <Switch.Label>Removed from a task</Switch.Label>
                            <Switch.Control />

                        </Switch.Root>
                        <Text fontSize="sm" color="gray.500">
                            You are removed from a task.
                        </Text>
                    </Box>
                    <Box mt='24px'>
                        <Switch.Root
                            width='100%'
                            display="flex"
                            alignItems="flex-start"
                            justifyContent="space-between" >
                            <Switch.HiddenInput />

                            <Switch.Label>Task Archived</Switch.Label>
                            <Switch.Control />

                        </Switch.Root>
                        <Text fontSize="sm" color="gray.500">
                            Tasks you are watching are archived.
                        </Text>
                    </Box>
                </Box>

            </Box>
            <Box>
                <Box mt='8px' mb='4px'>
                    <Text fontWeight="semibold" fontSize="md" mb={2}  color="gray.800">Task Notification</Text>
                    <Text fontSize="sm" color="gray.600" mt='4px'>
                        Subscribe for notifications for cards you create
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

                            <Switch.Label>Watch created tasks</Switch.Label>
                            <Switch.Control />

                        </Switch.Root>
                        <Text fontSize="sm" color="gray.500">
                            Subscribe for notifications for cards you create
                        </Text>
                    </Box>
                    <Box mt='24px'>
                        <Switch.Root
                            width='100%'
                            display="flex"
                            alignItems="flex-start"
                            justifyContent="space-between" >
                            <Switch.HiddenInput />

                            <Switch.Label>Watch created tasks</Switch.Label>
                            <Switch.Control />

                        </Switch.Root>
                        <Text fontSize="sm" color="gray.500">
                            Subscribe for notifications for cards you create
                        </Text>
                    </Box>
                </Box>

            </Box>
        </>

    );
};

export default Preferences;