import { useState } from "react";
import {
    Box,
    Flex,
    Text,
    Progress,
    Button,
    VStack,
    Spacer,
    HStack,
    Input,
} from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import AvatarGroupList from "@ZComponents/AvatarGroup";
//icons
import { FaRegCalendarAlt, FaRegCheckCircle } from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";


const Checklist = ({cardData}) => {
    const [subtasks, setSubtasks] = useState([
        { id: 1, label: "Sub task one", completed: false },
        { id: 2, label: "Sub task two", completed: false },
    ]);
    const [editingId, setEditingId] = useState(null);
    const [editedLabel, setEditedLabel] = useState("");
    const [isEditingHeading, setIsEditingHeading] = useState(false);
    const [heading, setHeading] = useState(__("Subtask Group", "zenboards"));


    const handleToggle = (id) => {
        setSubtasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const handleAddSubtask = () => {
        const newId = subtasks.length + 1;
        setSubtasks((prev) => [
            ...prev,
            { id: newId, label: `Sub task ${newId}`, completed: false },
        ]);
    };

    const progress =
        subtasks.length === 0
            ? 0
            : Math.round(
                (subtasks.filter((task) => task.completed).length / subtasks.length) *
                100
            );
    return (
        <Box bg="white" p={4} width="100%">
            <Flex align="center" mb={2}>
                {isEditingHeading ? (
                    <Input
                        autoFocus
                        size="sm"
                        value={heading}
                        onChange={(e) => setHeading(e.target.value)}
                        onBlur={() => setIsEditingHeading(false)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") setIsEditingHeading(false);
                        }}
                        fontWeight="600"
                        fontSize="14px"
                        color="#161A1D"
                    />
                ) : (
                    <Text
                        color="#161A1D"
                        fontSize="14px"
                        fontWeight="600"
                        cursor="pointer"
                        onClick={() => setIsEditingHeading(true)}
                    >
                        {heading}
                    </Text>
                )}
                <Spacer />
                <BsThreeDotsVertical />
            </Flex>
            <Progress.Root value={progress} width="100%">
                <HStack gap="5">
                    <Progress.Track flex="1">
                        <Progress.Range />
                    </Progress.Track>
                    <Progress.ValueText>{progress}%</Progress.ValueText>
                </HStack>
            </Progress.Root>
            <VStack mt="8px" align="start">
                {subtasks.map((task) => (
                    <Flex
                        key={task.id}
                        cursor="pointer"
                        _hover={{ bg: "gray.100" }}
                        align="center"
                        rounded="4px"
                        p="4px"
                        w="100%">
                        <Box
                            color={task.completed ? "green.500" : "gray.400"}
                        >
                            <FaRegCheckCircle
                                cursor="pointer"
                                onClick={() => handleToggle(task.id)}
                            />
                        </Box>
                        {editingId === task.id ? (
                            <Input
                                autoFocus
                                size="sm"
                                ml={2}
                                value={editedLabel}
                                onChange={(e) => setEditedLabel(e.target.value)}
                                onBlur={() => {
                                    setSubtasks((prev) =>
                                        prev.map((t) =>
                                            t.id === task.id ? { ...t, label: editedLabel } : t
                                        )
                                    );
                                    setEditingId(null);
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        setSubtasks((prev) =>
                                            prev.map((t) =>
                                                t.id === task.id ? { ...t, label: editedLabel } : t
                                            )
                                        );
                                        setEditingId(null);
                                    }
                                }}
                            />
                        ) : (
                            <Text
                                ml={2}
                                color="#161A1D"
                                fontSize="14px"
                                fontWeight="500"
                                cursor="pointer"
                                onClick={() => {
                                    setEditingId(task.id);
                                    setEditedLabel(task.label);
                                }}
                            >
                                {task.label}
                            </Text>
                        )}
                        <Spacer />
                        <FaRegCalendarAlt />
                        <Button
                            size="sm"
                            variant="ghost"
                            fontWeight="normal"
                        >
                            Set Dates
                        </Button>
                        <AvatarGroupList
                            avatars={[]}
                            onClick={''}
                            isAssignable={true}
                        />
                        <BsThreeDotsVertical />
                    </Flex>
                ))}
            </VStack>

            {/* Add Subtask */}
            <Button
                onClick={handleAddSubtask}
                leftIcon={''}
                size="sm"
                mt={4}
                variant="outline"
                colorScheme="purple"
            >
                + Add Subtask
            </Button>
        </Box >
    );
};

export default Checklist;