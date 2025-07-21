import { useEffect, useState } from "react";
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
import { FaRegCalendarAlt, FaRegCheckCircle } from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useFormikContext } from "formik";

const Checklist = ({ cardData }) => {
    const { setFieldValue, handleSubmit, submitForm } = useFormikContext();
    const [subtasks, setSubtasks] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editedLabel, setEditedLabel] = useState("");
    const [isEditingHeading, setIsEditingHeading] = useState(false);
    const [isAdding, setIsAdding] = useState(false);
    const [heading, setHeading] = useState(__("Subtask Group", "zenboards"));

    useEffect(() => {
        if (cardData?.checklist?.length) {
            setSubtasks(cardData.checklist);
        }
    }, [cardData]);

    const handleToggle = (id) => {
        setSubtasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const progress =
        subtasks.length === 0
            ? 0
            : Math.round(
                (subtasks.filter((task) => task.completed).length / subtasks.length) * 100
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
                        w="100%"
                    >
                        <Box color={task.completed ? "green.500" : "gray.400"}>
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
                                                t.id === task.id
                                                    ? { ...t, label: editedLabel }
                                                    : t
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
                        <Button size="sm" variant="ghost" fontWeight="normal">
                            Set Dates
                        </Button>
                        <AvatarGroupList avatars={[]} onClick={''} isAssignable={true} />
                        <BsThreeDotsVertical />
                    </Flex>
                ))}
            </VStack>

            {isAdding ? (
                <Box w="100%">
                    <Input
                        name="checklist_label"
                        placeholder="Subtask title"
                        //   value={values.checklist_label}
                        onChange={(e) => {
                            setFieldValue("checklist_label", e.target.value);
                            setFieldValue("board_id", cardData.board_id)
                            setFieldValue("column_id", cardData.column_id)
                            setFieldValue("task_id", cardData.task_id)
                        }}
                        mt={2}
                        size="sm"
                    />
                    <HStack mt={2}>
                        <Button
                            onClick={() => {
                                submitForm();
                                setTimeout(() => {
                                    setIsAdding(false);
                                }, 500);
                            }
                        }
                            size="sm"
                            bg="var(--zenboards-primary-color)"
                        >
                            Save
                        </Button>
                        <Button
                            onClick={() => {
                                setFieldValue("checklist_label", "");
                                setIsAdding(false);
                            }}
                            size="sm"
                            variant="ghost"
                        >
                            Cancel
                        </Button>
                    </HStack>
                </Box>
            ) : (
                <Button
                    onClick={() => setIsAdding(true)}
                    size="sm"
                    mt={4}
                    variant="outline"
                    colorScheme="purple"
                >
                    + Add Subtask
                </Button>
            )}
        </Box>
    );
};

export default Checklist;
