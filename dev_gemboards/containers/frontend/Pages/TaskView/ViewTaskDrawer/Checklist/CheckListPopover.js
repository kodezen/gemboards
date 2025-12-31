import { useState } from "react";
import { Box, Flex, Text, Progress, Button, Spacer, HStack, Input, Icon, } from "@chakra-ui/react";
import { __ } from "@wordpress/i18n";
import { useFormikContext } from "formik";
import { useDispatch } from "react-redux";
import { deleteCheckListInCard, toggleCheckListItem } from "@GemBoardsRedux/slices/BoardSlice/checkList/checkList";
import GemBoardMenu from "@GemBoardsComponents/Chakra/GemBoardMenu";
import { makeRequestPro } from "@GemBoardsUtils/helper";
//icons
import { MdCheckCircle, MdOutlineEdit, MdOutlineRadioButtonUnchecked } from "react-icons/md";
import { LuArchive } from "react-icons/lu";
import { GoPlus } from "react-icons/go";
import { BsTrash } from "react-icons/bs";
import { add } from "../../../../../../../assets/staticIcons";

const CheckListPopover = ({ checkListData, setCheckListData, showPlaceHolder, setShowPlaceHolder }) => {
    const { values } = useFormikContext();
    const dispatch = useDispatch();
    const [editingId, setEditingId] = useState(null);
    const [editingGroupId, setEditingGroupId] = useState(null);
    const [editedLabel, setEditedLabel] = useState("");
    const [editedGroupLabel, setEditedGroupLabel] = useState("");
    const [itemLabel, setItemLabel] = useState("");
    const [justEdited, setJustEdited] = useState(false);

    const handleAddChecklist = (groupID) => {
        makeRequestPro('add_checklist_item', {
            label: itemLabel,
            checklist_group_id: groupID
        }).then(res => {
            if (res) {
                setCheckListData(prev =>
                    prev.map(item => {
                        if (Number(item.id) === Number(groupID)) {
                            return { ...item, items: [...item.items, res] }
                        }
                        return item;
                    })
                )
            }
            setShowPlaceHolder(false);
            setItemLabel("");
        })
    }

    const handleToggle = (checklist_id, groupID) => {
        if (editingId || editingGroupId || justEdited) return;
        const group = checkListData.find((group) => Number(group.id) === Number(groupID));
        const toggledTask = group?.items?.find((item) => Number(item.id) === Number(checklist_id));

        if (!toggledTask) return;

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
                    if (Number(item.id) === Number(groupID)) {
                        return {
                            ...item,
                            items: item.items.map(listitem =>
                                Number(listitem.id) === Number(checklist_id)
                                    ? { ...listitem, is_checked: !listitem.is_checked }
                                    : listitem
                            )
                        }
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
                    if (Number(item.id) === Number(task.checklist_group_id)) {
                        return {
                            ...item, items: [...item.items.filter(listitem => Number(listitem.id) !== Number(task.id)
                            )]
                        }
                    }
                    return item;
                })
            );
        });
    };

    const handleUpdateChecklist = () => {
        if (!editedLabel || editedLabel.trim() === "") {
            setEditingId(null);
            setEditedLabel("");
            return;
        }

        makeRequestPro('update_checklist_item', {
            id: editingId,
            label: editedLabel
        }).then(() => {
            setCheckListData((prev) =>
                prev.map((group) => ({
                    ...group,
                    items: (group.items || []).map((item) =>
                        Number(item.id) === Number(editingId) ? { ...item, label: editedLabel } : item
                    )
                }))
            );

            setEditingId(null);
            setEditedLabel("");

            setJustEdited(true);
            setTimeout(() => setJustEdited(false), 300);
        });
    };

    const handleUpdateChecklistGroup = () => {
        makeRequestPro('update_checklist_group', {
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

            setJustEdited(true);
            setTimeout(() => setJustEdited(false), 300);
        });
    };
    const handleDeleteChecklistGroup = (groupID) => {
        makeRequestPro('delete_checklist_group', {
            id: groupID,
        }).then(() => {
            setCheckListData((prev) =>
                prev.filter((item) => Number(item.id) !== Number(groupID))
            );
        });
    };

    return (
        <Flex direction="column" gap="16px">
            {!!checkListData?.length && checkListData.map((checkListGroup) => {
                const progress = checkListGroup?.items?.length === 0 ? 0 : Math.round(
                    (checkListGroup?.items?.filter((task) => task.is_checked)?.length / checkListGroup?.items?.length) * 100
                );
                return (
                    <Box width="100%" border="1px solid var(--gemboards-border-color)" borderRadius="4px">
                        <Flex alignItems="center" justifyContent="space-between" gap={3} borderBottom="1px solid var(--gemboards-border-color)" padding="10px 12px">
                            <Flex alignItems="center" gap={2} minW="50%">
                                {Number(editingGroupId) === Number(checkListGroup.id) ? (
                                    <Input
                                        value={editedGroupLabel}
                                        bg={'white'}
                                        border={'1px solid var(--gemboards-border-color)'}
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
                                            {checkListGroup.label}
                                        </Text>
                                        <Progress.Root
                                            value={parseInt(progress)}
                                            width="25%"
                                        >
                                            <HStack gap="12px" >
                                                <Progress.Track rounded="4px" height="8px" flex="1">
                                                    <Progress.Range bg="var(--gemboards-primary-color)" />
                                                </Progress.Track>
                                                <Progress.ValueText>{parseInt(progress)}%</Progress.ValueText>
                                            </HStack>
                                        </Progress.Root>
                                    </>
                                )}
                            </Flex>

                            <GemBoardMenu
                                btnStyles={{ height: "auto", minWidth: "auto", padding: "4px", border: "1px solid var(--gemboards-border-color)", bg: "#FFF" }}
                                items={[
                                    {
                                        label: __("Edit", "gemboards"),
                                        value: "edit",
                                        icon: MdOutlineEdit,
                                        onClick: () => {
                                            setEditedGroupLabel(checkListGroup.label)
                                            setEditingGroupId(checkListGroup.id)
                                        },
                                    },
                                    {
                                        label: __("Add another item", "gemboards"),
                                        value: 'add-task',
                                        icon: add,
                                        onClick: () => setShowPlaceHolder(checkListGroup.id),
                                    },
                                    {
                                        label: __('Delete', 'gemboards'),
                                        value: 'delete',
                                        icon: BsTrash,
                                        styles: {
                                            color: 'fg.error',
                                            _hover: {
                                                bg: 'bg.error',
                                                color: 'fg.error',
                                            },
                                        },
                                        onClick: () => handleDeleteChecklistGroup(checkListGroup.id),
                                    },
                                ]}
                            />
                        </Flex>

                        <Flex direction="column">
                            {!!checkListGroup?.items?.length && checkListGroup?.items.map((task) => (
                                <Flex
                                    key={task.id}
                                    cursor="pointer"
                                    _hover={{ bg: !editingId ? "gray.100" : "" }}
                                    bg={task?.is_checked ? "gray.100" : ""}
                                    align="center"
                                    p="4px 8px"
                                    w="100%"
                                    gap={'10px'}
                                    borderBottom="1px solid var(--gemboards-border-color)"
                                    onClick={() => { if (editingId || editingGroupId || justEdited) return; handleToggle(task.id, checkListGroup.id); }}
                                >
                                    <Button
                                        variant="plain"
                                        minWidth="auto"
                                        height="auto"
                                        bg="transparent"
                                        p={0}
                                        color={task?.is_checked ? "var(--gemboards-primary-color)" : "var(--gemboards-font-black)"}
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            handleToggle(task.id, checkListGroup.id);
                                        }}
                                    >
                                        <Icon
                                            as={task?.is_checked ? MdCheckCircle : MdOutlineRadioButtonUnchecked}
                                            boxSize="16px"
                                        />
                                    </Button>

                                    {editingId === task.id ? (
                                        <Input
                                            size="sm"
                                            ml={2}
                                            value={editedLabel}
                                            bg={'white'}
                                            border={'1px solid var(--gemboards-border-color)'}
                                            outline={'none'}
                                            onChange={(e) => setEditedLabel(e.target.value)}
                                            onBlur={(e) => {
                                                e.stopPropagation();
                                                handleUpdateChecklist()
                                            }}
                                            onKeyDown={(e) => {
                                                e.stopPropagation();
                                                if (e.key === "Enter") handleUpdateChecklist();
                                                if (e.key === "Escape") { setEditingId(null); setEditedLabel(""); }
                                            }}
                                        />
                                    ) : (
                                        <Text
                                            ml={2}
                                            color={task?.is_checked ? "var(--gemboards-font-color)" : "var(--gemboards-font-black)"}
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

                                    <GemBoardMenu
                                        btnStyles={{ height: "auto", minWidth: "auto", padding: "4px", border: "1px solid var(--gemboards-border-color)", bg: "#FFF" }}
                                        items={[
                                            {
                                                label: __("Edit", "gemboards"),
                                                value: "edit",
                                                icon: MdOutlineEdit,
                                                onClick: () => {
                                                    setEditingId(task.id);
                                                    setEditedLabel(task.label);
                                                },
                                            },
                                            {
                                                label: __('Delete', 'gemboards'),
                                                value: 'delete',
                                                icon: LuArchive,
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

                            {(Number(showPlaceHolder) === Number(checkListGroup.id)) && (
                                <Flex alignItems={'center'} gap={'8px'} border="1px solid var(--gemboards-primary-color)" borderRadius="4px" margin="4px 8px">
                                    <Input
                                        autoFocus
                                        size="sm"
                                        value={itemLabel}
                                        outline={'none'}
                                        onChange={(e) => {
                                            setItemLabel(e.target.value)
                                        }}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                handleAddChecklist(checkListGroup.id);
                                            }
                                        }}
                                        fontWeight="500"
                                        fontSize="14px"
                                        color="var(--gemboards-font-black)"
                                        border="none"
                                        style={{ caretColor: 'var(--gemboards-primary-color)', outlineColor: 'transparent' }}
                                    />

                                    <Button
                                        onClick={() => {
                                            setShowPlaceHolder(false);
                                            setItemLabel("")
                                        }}
                                        size="xs"
                                        bg="transparent"
                                        color="var(--gemboards-font-black)"
                                        border="1px solid var(--gemboards-border-color)"
                                        _hover={{ bg: "var(--gemboards-secondary-color)" }}
                                        lineHeight="16px"
                                        fontSize="12px"
                                        fontWeight="500"
                                        height="auto"
                                        padding="4px 8px"
                                    >
                                        {__('Cancel', 'gemboards')}
                                    </Button>

                                    <Button
                                        onClick={() => {
                                            setShowPlaceHolder(checkListGroup.id);
                                            handleAddChecklist(checkListGroup.id);
                                        }}
                                        size="xs"
                                        bg="var(--gemboards-primary-color)"
                                        color="#FFF"
                                        lineHeight="16px"
                                        fontSize="12px"
                                        fontWeight="500"
                                        height="auto"
                                        padding="4px 8px"
                                        mr="10px"
                                    >
                                        {__('Save', 'gemboards')}
                                    </Button>
                                </Flex>
                            )}

                            {Number(showPlaceHolder) !== Number(checkListGroup.id) && (
                                <Button
                                    onClick={() => setShowPlaceHolder(checkListGroup.id)}
                                    display="flex"
                                    gap={1}
                                    alignItems="center"
                                    justifyContent="flex-start"
                                    size="xs"
                                    bg="transparent"
                                    color="var(--gemboards-font-black)"
                                    lineHeight="16px"
                                    fontSize="12px"
                                    fontWeight="500"
                                    height="auto"
                                    minWidth="auto"
                                    padding="16px 24px"
                                >
                                    <GoPlus /> {__("Add another item", "gemboards")}
                                </Button>
                            )}
                        </Flex>
                    </Box>
                )
            })}
        </Flex>
    );
};

export default CheckListPopover;
