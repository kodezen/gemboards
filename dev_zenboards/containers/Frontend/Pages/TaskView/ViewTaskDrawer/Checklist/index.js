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
import { deleteCheckListInCard, toggleCheckListItem } from "@ZBRedux/slices/BoardSlice/checkList/checkList";
import ZMenu from "@ZBComponents/Chakra/ZBMenu";
import AvatarGroupList from "@ZBComponents/AvatarGroup";
//icons
import { FaRegCheckCircle } from "react-icons/fa";
import { MdOutlineEdit } from "react-icons/md";
import { LuArchive } from "react-icons/lu";
import { BsThreeDotsVertical } from "react-icons/bs";
import { makeRequest } from "@ZBUtils/helper";

const Checklist = ({ checkListData, setCheckListData }) => {
    const { values } = useFormikContext();
    const dispatch = useDispatch();
    const [editingId, setEditingId] = useState(null);
    const [editedLabel, setEditedLabel] = useState("");
    const [isAdding, setIsAdding] = useState(false);

    const handleToggle = (checklist_id) => {

        const toggledTask = checkListData.find((task) => task.id === checklist_id);
        const newCheckedState = toggledTask.is_checked ? 0 : 1;

        const toggleData = {
            checklist_id: checklist_id,
            board_id: values.board_id,
            column_id: values.column_id,
            task_id: values.task_id,
            is_checked: newCheckedState,
        }

        dispatch(toggleCheckListItem(toggleData)).then(({ payload }) => {
            setCheckListData((prev) =>
                prev.map((task) =>
                    task.id === checklist_id ? { ...task, is_checked: !task.is_checked } : task
                )
            );
        });
    };

    const progress = checkListData.length === 0 ? 0 : Math.round(
        (checkListData.filter((task) => task.is_checked).length / checkListData.length) * 100
    );

    const handleDeleteChecklist = (task) => {
        const taskData = {
            checklist_id: task.id,
            board_id: values.board_id,
            column_id: values.column_id,
            task_id: values.task_id,
        }
        dispatch(deleteCheckListInCard(taskData)).then(({ payload }) => {
            setCheckListData((prev) =>
                prev.filter((item) => Number(item.id) !== Number(task.id))
            );
        });
    };

    const handleUpdateChecklist = (id, label) => {
        makeRequest('update_checklist_item', {
            id: editingId,
            label: editedLabel
        }).then(() => {
            setCheckListData((prev) =>
                prev.map((task) =>
                    Number(task.id) === Number(editingId) ? { ...task, label: editedLabel } : task
                )
            );
            setEditingId(null);
        });
    };

    return (
        <Box width="100%">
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
                {checkListData.map((task) => (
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
                                    handleUpdateChecklist()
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

            {/* {isAdding ? (
                <Box w="100%">
                    <Input
                        name="checklist_label"
                        placeholder="Subtask title"
                        bg={'white'}
                        border={'1px solid var(--zenboards-border-color)'}
                        outline={'none'}
                        onChange={(e) => {
                            // setFieldValue("checklist_label", e.target.value);
                        }}
                        mt={2}
                        size="sm"
                    />

                    <HStack mt={2}>
                        <Button
                            onClick={() => {
                                // handleSubmit();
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
                                // setFieldValue("checklist_label", "");
                                setIsAdding(false);
                            }}
                            size="sm"
                            variant="ghost"
                        >
                            {__('Cancel', 'zenboards')}
                        </Button>
                    </HStack>
                </Box>
            ) : ( */}
            {/* // <Button */}
            {/* //     onClick={() => setIsAdding(true)}
                //     size="sm"
                //     mt={4}
                //     variant="outline"
                //     colorScheme="purple"
                // >
                //     {__('Add another Subtask', 'zenboards')}
                // </Button> */}
            {/* //             <></>
    // ) */}
            {/* } */}
        </Box >
    );
};

export default Checklist;
