import React, { useState } from 'react';
import {
    Box,
    Flex,
    Heading,
    Text,
    Avatar,
    Badge,
    Button,
    VStack,
    HStack,
    Tabs,
    TabList,
    TabPanels,
    Tab,
    TabPanel,
    Switch,
    FormControl,
    FormLabel,
    Divider
} from '@chakra-ui/react'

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
        <Box>
            <Heading size="md" mb={2} color="gray.800">Task Notification</Heading>
            <Text fontSize="sm" color="gray.600" mb={8}>
                Subscribe for notifications for cards you create
            </Text>

            <Box flex={1} mr={4}>
                <Switch.Root>
                    <Switch.HiddenInput />
                    <Switch.Label>Watch created tasks</Switch.Label>
                    <Switch.Control />
                </Switch.Root>
                <Text fontSize="sm" color="gray.500">
                    Subscribe for notifications for cards you create
                </Text>
            </Box>



            {/* <VStack spacing={6} align="stretch">
        <FormControl display="flex" alignItems="flex-start" justifyContent="space-between">
          <Box flex={1} mr={4}>
            <FormLabel mb={1} fontSize="sm" fontWeight="medium" color="gray.800">
              Watch created tasks
            </FormLabel>
            <Text fontSize="sm" color="gray.500">
              Subscribe for notifications for cards you create
            </Text>
          </Box>
          <Switch
            isChecked={notifications.watchCreated}
            onChange={() => handleNotificationToggle('watchCreated')}
            colorScheme="blue"
            size="md"
          />
        </FormControl>

        <FormControl display="flex" alignItems="flex-start" justifyContent="space-between">
          <Box flex={1} mr={4}>
            <FormLabel mb={1} fontSize="sm" fontWeight="medium" color="gray.800">
              Watch on commenting
            </FormLabel>
            <Text fontSize="sm" color="gray.500">
              Subscribe for notifications for a task if you comment or reply on it
            </Text>
          </Box>
          <Switch
            isChecked={notifications.watchCommenting}
            onChange={() => handleNotificationToggle('watchCommenting')}
            colorScheme="blue"
            size="md"
          />
        </FormControl>

        <FormControl display="flex" alignItems="flex-start" justifyContent="space-between">
          <Box flex={1} mr={4}>
            <FormLabel mb={1} fontSize="sm" fontWeight="medium" color="gray.800">
              Removed from a task
            </FormLabel>
            <Text fontSize="sm" color="gray.500">
              You are removed from a task
            </Text>
          </Box>
          <Switch
            isChecked={notifications.removedFromTask}
            onChange={() => handleNotificationToggle('removedFromTask')}
            colorScheme="blue"
            size="md"
          />
        </FormControl>

        <FormControl display="flex" alignItems="flex-start" justifyContent="space-between">
          <Box flex={1} mr={4}>
            <FormLabel mb={1} fontSize="sm" fontWeight="medium" color="gray.800">
              Task Archived
            </FormLabel>
            <Text fontSize="sm" color="gray.500">
              Tasks you are watching are archived
            </Text>
          </Box>
          <Switch
            isChecked={notifications.taskArchived}
            onChange={() => handleNotificationToggle('taskArchived')}
            colorScheme="blue"
            size="md"
          />
        </FormControl>

        <Divider my={4} />

        <Text fontSize="sm" color="gray.600" mb={6}>
          Subscribe for notifications for cards you create
        </Text>

        <FormControl display="flex" alignItems="flex-start" justifyContent="space-between">
          <Box flex={1} mr={4}>
            <FormLabel mb={1} fontSize="sm" fontWeight="medium" color="gray.800">
              Watch created tasks
            </FormLabel>
            <Text fontSize="sm" color="gray.500">
              Subscribe for notifications for cards you create
            </Text>
          </Box>
          <Switch
            isChecked={notifications.watchCreated2}
            onChange={() => handleNotificationToggle('watchCreated2')}
            colorScheme="blue"
            size="md"
          />
        </FormControl>

        <FormControl display="flex" alignItems="flex-start" justifyContent="space-between">
          <Box flex={1} mr={4}>
            <FormLabel mb={1} fontSize="sm" fontWeight="medium" color="gray.800">
              Watch created tasks
            </FormLabel>
            <Text fontSize="sm" color="gray.500">
              Subscribe for notifications for cards you create
            </Text>
          </Box>
          <Switch
            isChecked={notifications.watchCreated3}
            onChange={() => handleNotificationToggle('watchCreated3')}
            colorScheme="blue"
            size="md"
          />
        </FormControl>
      </VStack> */}
        </Box>
    );
};

export default Preferences;