import { Box, Badge, Avatar, Text, HStack, Spacer } from "@chakra-ui/react";
import { __ } from '@wordpress/i18n';

const TaskCard = ({
    board_name = __('Board 1', 'gemboards'),
    column_title = __('Column 1', 'gemboards'),
    card_title = __('Card 1', 'gemboards'),
    priority = __('Low', 'gemboards'),
    due_date = "N/A",
    assignee = []
}) => {
    return (
        <Box
            className="zenbaords-task-card "
            mb="16px"
            p="12px"
            bg="white"
        >
            <HStack
                spacing="4px" mb="4px"
            >
                <Text
                    fontSize="sm"
                    color="gray.600"
                >
                    {board_name}
                </Text>
                <Badge
                    color="green"
                    fontSize="0.7em"
                >{column_title}</Badge>
            </HStack>

            <Text fontWeight="bold" fontSize="md">{card_title}</Text>

            <HStack
                mt="2px"
            >
                <Badge
                    color={priority === "High" ? "red" : "gray"}
                    variant="solid"
                    fontSize="0.7em"
                    bg="white"
                >
                    ● {priority}
                </Badge>
                <Text
                    fontSize="sm"
                    color="gray.500">
                    Due Date: {due_date === "N/A" ? "N/A" : due_date}
                </Text>
                <Spacer />
                <HStack
                    spacing="-10px">
                    {assignee.length > 0 && assignee.map(user => (
                        <Avatar.Root key={user.id}>
                            <Avatar.Fallback
                                name={user.name}
                            />
                            <Avatar.Image
                                src={user.avatar}
                            />
                        </Avatar.Root>
                    ))}
                </HStack>
            </HStack>
        </Box>
    );
};

export default TaskCard;
