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
import { useFormikContext } from "formik";
import { useDispatch } from "react-redux";
import { deleteCheckListInCard, toggleCheckListItem } from "@ZRedux/slices/BoardSlice/checkList/checkList";
import ZMenu from "@ZComponents/Chakra/ZBMenu";
import AvatarGroupList from "@ZComponents/AvatarGroup";
//icons
import { FaRegCalendarAlt, FaRegCheckCircle } from "react-icons/fa";
import { MdOutlineEdit } from "react-icons/md";
import { LuArchive } from "react-icons/lu";
import { BsThreeDotsVertical } from "react-icons/bs";

const Checklist = ({ cardData, addMember }) => {
    const { setFieldValue, handleSubmit } = useFormikContext();
    const dispatch = useDispatch();
    const [tasks, setTasks] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editedLabel, setEditedLabel] = useState("");
    const [isEditingHeading, setIsEditingHeading] = useState(false);
    const [isAdding, setIsAdding] = useState(false);
    const [heading, setHeading] = useState(__("Subtask Group", "zenboards"));
    
    useEffect(() => {
        if (cardData?.checklist?.length) {
            setTasks(cardData.checklist);
        }
    }, [cardData]);

    const handleToggle = (checklist_id) => {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === checklist_id ? { ...task, is_checked: !task.is_checked } : task
            )
        );
        const toggledTask = tasks.find((task) => task.id === checklist_id);
        const newCheckedState = toggledTask.is_checked ? 0 : 1;

        const toggleData = {
            checklist_id: checklist_id,
            board_id: cardData.board_id,
            column_id: cardData.column_id,
            task_id: cardData.task_id,
            is_checked: newCheckedState,
        }

        dispatch(toggleCheckListItem(toggleData));
    };

    const progress =
        tasks.length === 0
            ? 0
            : Math.round(
                (tasks.filter((task) => task.is_checked).length / tasks.length) * 100
            );

    const handleDeleteChecklist = (task) => {
        const taskData = {
            checklist_id: task.id,
            board_id: cardData.board_id,
            column_id: cardData.column_id,
            task_id: cardData.task_id,
        }
        dispatch(deleteCheckListInCard(taskData));
    };

    return (
        <Box width="100%">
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

            <Progress.Root
                value={progress}
                width="100%"
            >
                <HStack gap="5" >
                    <Progress.Track rounded="4px" height="8px" flex="1">
                        <Progress.Range bg="var(--zenboards-primary-color)" />
                    </Progress.Track>
                    <Progress.ValueText>{progress}%</Progress.ValueText>
                </HStack>
            </Progress.Root>

            <VStack mt="8px" align="start">
                {tasks.map((task) => (
                    <Flex
                        key={task.id}
                        cursor="pointer"
                        _hover={{ bg: !editingId ? "gray.100" : "" }}
                        bg={task?.is_checked ? "gray.100" : ""}
                        align="center"
                        rounded="4px"
                        p="4px 8px"
                        w="100%"
                        gap={'10px'}
                    >
                        <Box 
                            bg={task?.is_checked ? "green.500" : "gray.400"} 
                            color={task?.is_checked ? "green.500" : "gray.400"} 
                            borderRadius="50%" 
                            w={'20px'}
                            h={'20px'}
                            display={'flex'}
                            justifyContent={'center'}
                        >
                            <FaRegCheckCircle
                                cursor="pointer"
                                color={"white"}
                                onClick={() => handleToggle(task.id)}
                                size={'sm'}
                            />
                        </Box>

                        {editingId === task.id ? (
                            <Input
                                size="sm"
                                ml={2}
                                value={editedLabel}
                                bg={'white'}
                                border={'1px solid var(--zenboards-border-color)'}
                                outline={'none'}
                                onChange={(e) => setEditedLabel(e.target.value)}
                                onBlur={(e) => {
                                    e.stopPropagation();
                                    setTasks((prev) =>
                                        prev.map((t) =>
                                            t.id === task.id ? { ...t, label: editedLabel } : t
                                        )
                                    );
                                    setEditingId(null);
                                }}
                                onKeyDown={(e) => {
                                    e.stopPropagation();
                                    if (e.key === "Enter") {
                                        setTasks((prev) =>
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
                        {/* <FaRegCalendarAlt />
                        <Button size="sm" variant="ghost" fontWeight="normal">
                            Set Dates
                        </Button> */}
                        {/* <AvatarGroupList
                            avatars={[]}
                            // onClick={() => addMember(true)}
                            isAssignable={true} /> */}
                        <ZMenu
                            items={[
                                {
                                    label: __("Edit", "zenboards"),
                                    value: "edit",
                                    icon: <MdOutlineEdit />,
                                    styles: {
                                        fontWeight: '600',
                                    },
                                    onClick: () => {
                                        setEditingId(task.id);
                                        setEditedLabel(task.label);
                                    },
                                },
                                {
                                    label: __('Delete', 'zenboards'),
                                    value: 'delete',
                                    icon: <LuArchive />,
                                    styles: {
                                        color: 'fg.error',
                                        fontWeight: '600',
                                        _hover: {
                                            bg: 'bg.error',
                                            color: 'fg.error',
                                        },
                                    },
                                    onClick: () => handleDeleteChecklist(task),
                                },
                            ]}
                        />
                    </Flex>
                ))}
            </VStack>

            {isAdding ? (
                <Box w="100%">
                    <Input
                        name="checklist_label"
                        placeholder="Subtask title"
                        bg={'white'}
                        border={'1px solid var(--zenboards-border-color)'}
                        outline={'none'}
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
                                handleSubmit();
                                setTimeout(() => {
                                    setIsAdding(false);
                                }, 500);
                            }}
                            size="sm"
                            bg="var(--zenboards-primary-color)"
                        >
                            {__('Add', 'zenboards')}
                        </Button>
                        <Button
                            onClick={() => {
                                setFieldValue("checklist_label", "");
                                setIsAdding(false);
                            }}
                            size="sm"
                            variant="ghost"
                        >
                            {__('Cancel', 'zenboards')}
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
                    {__('Add another Subtask', 'zenboards')}
                </Button>
            )}
        </Box>
    );
};

export default Checklist;
