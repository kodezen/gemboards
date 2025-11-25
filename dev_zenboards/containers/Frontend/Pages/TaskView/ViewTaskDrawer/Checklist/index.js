import { useState } from "react";
import {
    Box,
    Flex,
    Text,
    Progress,
    Button,
    Spacer,
    HStack,
    Input,
    Icon,
} from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import { useFormikContext } from "formik";
import { useDispatch } from "react-redux";
import { deleteCheckListInCard, toggleCheckListItem } from "@ZBRedux/slices/BoardSlice/checkList/checkList";
import ZBMenu from "@ZBComponents/Chakra/ZBMenu";
//icons
import { MdOutlineCheckBoxOutlineBlank, MdOutlineEdit } from "react-icons/md";
import { LuArchive } from "react-icons/lu";
import { makeRequest } from "@ZBUtils/helper";
import { GoPlus } from "react-icons/go";
import { IoCheckbox } from "react-icons/io5";

const Checklist = ({ checkListData, setCheckListData }) => {
    const { values } = useFormikContext();
    const dispatch = useDispatch();
    const [editingId, setEditingId] = useState(null);
    const [editingGroupId, setEditingGroupId] = useState(null);
    const [editedLabel, setEditedLabel] = useState("");
    const [editedGroupLabel, setEditedGroupLabel] = useState("");
    const [itemLabel, setitemLabel] = useState("");
    const [showPlaceHolder, setShowPlaceHolder] = useState(false);

    const handleAddChecklist = (groupID) => {
        makeRequest('add_checklist_item', {
            label: itemLabel,
            checklist_group_id: groupID
        }).then(res => {
            if (res) {
                setCheckListData(prev => 
                    prev.map(item => {
                        if(Number(item.id) === Number(groupID)) {
                            return {...item, items: [...item.items, res]}
                        }
                        return item;
                    })
                )
            }
            setShowPlaceHolder(false);
            setitemLabel("");
        })
    }

    const handleToggle = (checklist_id, groupID) => {
        const toggledTask = checkListData.find((task) => task.id === checklist_id);
        const newCheckedState = toggledTask.is_checked ? 0 : 1;

        const toggleData = {
            checklist_id: checklist_id,
            board_id: values.board_id,
            column_id: values.column_id,
            task_id: values.task_id,
            is_checked: newCheckedState,
            sprint_id: values?.sprint_id ?? 0
        }

        dispatch(toggleCheckListItem(toggleData)).then(() => {
            setCheckListData((prev) =>
                prev.map(item => {
                        if(Number(item.id) === Number(groupID)) {
                            return {...item, items: [...item.items.map(listitem => Number(listitem.id) === Number(checklist_id) ? { ...listitem, is_checked: !listitem.is_checked } : listitem
                            ) ]}
                        }
                        return item;
                    })
            );
        });
    };

    const handleDeleteChecklist = (task) => {
        const taskData = {
            checklist_id: task.id,
            board_id: values.board_id,
            column_id: values.column_id,
            task_id: values.task_id,
            sprint_id: values?.sprint_id ?? 0
        }
        dispatch(deleteCheckListInCard(taskData)).then(() => {
            setCheckListData((prev) =>
                prev.map(item => {
                    if(Number(item.id) === Number(task.checklist_group_id)) {
                        return {...item, items: [...item.items.filter(listitem => Number(listitem.id) !== Number(task.id)
                        ) ]}
                    }
                    return item;
                })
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
    const handleUpdateChecklistGroup = () => {
        makeRequest('update_checklist_group', {
            id: editingGroupId,
            label: editedGroupLabel,
        }).then(() => {
            setCheckListData((prev) =>
                prev.map((task) =>
                    Number(task.id) === Number(editingGroupId) ? { ...task, label: editedGroupLabel } : task
                )
            );
            setEditingGroupId(null);
            setEditedGroupLabel("");
        });
    };
    const handleDeleteChecklistGroup = (groupID) => {
        makeRequest('delete_checklist_group', {
            id: groupID,
        }).then(() => {
            setCheckListData((prev) =>
                prev.filter((item) => Number(item.id) !== Number(groupID))
            );
        });
    };

    return (
        <>
            {!!checkListData?.length && checkListData.map((checkListgroup) => {
                const progress = checkListgroup?.items?.length === 0 ? 0 : Math.round(
                    (checkListgroup?.items?.filter((task) => task.is_checked)?.length / checkListgroup?.items?.length) * 100
                );
                return (
                    <Box width="100%" border="1px solid var(--zenboards-border-color)" borderRadius="4px" mb={4}>
                        <Flex alignItems="center" justifyContent="space-between" gap={3} borderBottom="1px solid var(--zenboards-border-color)" padding="10px 12px">
                            <Flex alignItems="center" gap={2} minW="50%">
                                {Number(editingGroupId) === Number(checkListgroup.id) ? (
                                    <Input
                                        value={editedGroupLabel}
                                        bg={'white'}
                                        border={'1px solid var(--zenboards-border-color)'}
                                        outline={'none'}
                                        onChange={(e) => {
                                            setEditedGroupLabel(e.target.value)
                                        }}
                                        onBlur={() => {
                                            handleUpdateChecklistGroup()
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") handleUpdateChecklistGroup();
                                        }}
                                        mt={2}
                                        size="sm"
                                    />
                                ) : (
                                    <>
                                        <Text fontSize="16px" fontWeight="500" lineHeight="24px">
                                            {checkListgroup.label}
                                        </Text>
                                        <Progress.Root
                                            value={parseInt(progress)}
                                            width="25%"
                                        >
                                            <HStack gap="12px" >
                                                <Progress.Track rounded="4px" height="8px" flex="1">
                                                    <Progress.Range bg="var(--zenboards-primary-color)" />
                                                </Progress.Track>
                                                <Progress.ValueText>{parseInt(progress)}%</Progress.ValueText>
                                            </HStack>
                                        </Progress.Root>
                                    </>
                                )}
                            </Flex>


                            <ZBMenu
                                btnStyles={{ height: "auto", minWidth: "auto", padding: "4px", border: "1px solid var(--zenboards-border-color)", bg: "#FFF" }}
                                items={[
                                    {
                                        label: __("Edit", "zenboards"),
                                        value: "edit",
                                        icon: <MdOutlineEdit />,
                                        onClick: () => {
                                            setEditedGroupLabel(checkListgroup.label)
                                            setEditingGroupId(checkListgroup.id)
                                        },
                                    },
                                    {
                                        label: __("Add another item", "zenboards"),
                                        value: 'add-task',
                                        icon: <GoPlus />,
                                        onClick: () => setShowPlaceHolder(checkListgroup.id),
                                    },
                                    {
                                        label: __('Delete', 'zenboards'),
                                        value: 'delete',
                                        icon: <LuArchive />,
                                        styles: {
                                            color: 'fg.error',
                                            _hover: {
                                                bg: 'bg.error',
                                                color: 'fg.error',
                                            },
                                        },
                                        onClick: () => handleDeleteChecklistGroup(checkListgroup.id),
                                    },
                                ]}
                            />
                        </Flex>

                        <Flex direction="column">
                            {!!checkListgroup?.items?.length && checkListgroup?.items.map((task) => (
                                <Flex
                                    key={task.id}
                                    cursor="pointer"
                                    _hover={{ bg: !editingId ? "gray.100" : "" }}
                                    bg={task?.is_checked ? "gray.100" : ""}
                                    align="center"

                                    p="4px 8px"
                                    w="100%"
                                    gap={'10px'}
                                    borderBottom="1px solid var(--zenboards-border-color)"
                                >
                                    {/* <Box
                                        bg={task?.is_checked ? "green.500" : "gray.400"}
                                        color={task?.is_checked ? "green.500" : "gray.400"}
                                        borderRadius="50%"
                                        w={'20px'}
                                        h={'20px'}
                                        display={'flex'}
                                        justifyContent={'center'}
                                    >
                                    </Box> */}
                                    {task?.is_checked ? (
                                        <Icon
                                            as={IoCheckbox}
                                            cursor="pointer"
                                            color="var(--zenboards-primary-color)"
                                            onClick={() => handleToggle(task.id, checkListgroup.id)}
                                            boxSize="16px"
                                        />
                                    ) : (
                                        <Icon
                                            as={MdOutlineCheckBoxOutlineBlank}
                                            cursor="pointer"
                                            color="var(--zenboards-font-black)"
                                            onClick={() => handleToggle(task.id, checkListgroup.id)}
                                            boxSize="16px"
                                        />
                                    )}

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
                                            color={task?.is_checked ? "var(--zenboards-font-color)" : "var(--zenboards-font-black)"}
                                            textDecoration={task?.is_checked ? "line-through" : "none"}
                                            fontSize="14px"
                                            fontWeight="400"
                                            cursor="pointer"
                                            onClick={() => {
                                                setEditingId(task.id);
                                                setEditedLabel(task.label);
                                            }}
                                        >
                                            {task?.label}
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
                                    <ZBMenu
                                        btnStyles={{ height: "auto", minWidth: "auto", padding: "4px", border: "1px solid var(--zenboards-border-color)", bg: "#FFF" }}
                                        items={[
                                            {
                                                label: __("Edit", "zenboards"),
                                                value: "edit",
                                                icon: <MdOutlineEdit />,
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
                            {(Number(showPlaceHolder) === Number(checkListgroup.id)) && (
                                <Flex alignItems={'center'} gap={'8px'} border="1px solid var(--zenboards-primary-color)" borderRadius="4px" margin="4px 8px">
                                    <Input
                                        autoFocus
                                        size="sm"
                                        value={itemLabel}
                                        outline={'none'}
                                        onChange={(e) => {
                                            setitemLabel(e.target.value)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                handleAddChecklist(checkListgroup.id);
                                            }
                                        }}
                                        fontWeight="500"
                                        fontSize="14px"
                                        color="var(--zenboards-font-black)"

                                        border="none"
                                        style={{ caretColor: 'var(--zenboards-primary-color)', outlineColor: 'transparent' }}
                                    />

                                    <Button
                                        onClick={() => {
                                            setShowPlaceHolder(false);
                                            setitemLabel("")
                                        }}
                                        size="xs"
                                        bg="transparent"
                                        color="var(--zenboards-font-black)"
                                        border="1px solid var(--zenboards-border-color)"
                                        _hover={{ bg: "var(--zenboards-secondary-color)" }}
                                        lineHeight="16px"
                                        fontSize="12px"
                                        fontWeight="500"
                                        height="auto"
                                        padding="4px 8px"
                                    >
                                        {__('Cancel', 'zenboards')}
                                    </Button>

                                    <Button
                                        onClick={() => {
                                            setShowPlaceHolder(checkListgroup.id);
                                            handleAddChecklist(checkListgroup.id);
                                        }}
                                        size="xs"
                                        bg="var(--zenboards-primary-color)"
                                        color="#FFF"
                                        lineHeight="16px"
                                        fontSize="12px"
                                        fontWeight="500"
                                        height="auto"
                                        padding="4px 8px"
                                        mr="10px"
                                    >
                                        {__('Save', 'zenboards')}
                                    </Button>
                                </Flex>
                            )}
                            <Button
                                onClick={() => setShowPlaceHolder(checkListgroup.id)}
                                display="flex"
                                gap={1}
                                alignItems="center"
                                justifyContent="flex-start"
                                size="xs"
                                bg="transparent"
                                color="var(--zenboards-font-black)"
                                lineHeight="16px"
                                fontSize="12px"
                                fontWeight="500"
                                height="auto"
                                minWidth="auto"
                                padding="16px 40px"
                            >
                                <GoPlus /> {__("Add another item", "zenboards")}
                            </Button>
                        </Flex>

                        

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
                )
            })}
        </>
    );
};

export default Checklist;
