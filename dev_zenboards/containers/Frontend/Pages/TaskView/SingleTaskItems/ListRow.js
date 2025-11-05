import React from 'react';
import { __ } from '@wordpress/i18n';
import { AvatarGroup, Box, Button, Flex, Input, Menu, Portal, Text } from '@chakra-ui/react';
import { CiFlag1 } from 'react-icons/ci';
import { useFormikContext } from 'formik';
import { generateSlug, plugin_root_url } from '@ZBUtils/helper';
import { FiFlag } from 'react-icons/fi';

const ListRow = ({
    newTask,
    setNewTask,
    formatDate,
    setCurrentColumnId,
    column,
    setOpenTaskInput,
}) => {
    const { values, setFieldValue, isSubmitting, handleSubmit } = useFormikContext();
    console.log({values})

    return (
        <Flex
            role="row"
            align="center"
            gap="8px"
            p="8px 12px 8px 0"
            borderBottom="1px solid var(--zenboards-border-color)"
        >
            {/* Name (55%) */}
            <Box flexBasis="55%" flexShrink={0}>
                <Flex align="center" justifyContent="space-between" gap="8px">
                    <Input
                        name="card_title"
                        placeholder={__('Enter task name', 'zenboards')}
                        value={newTask?.title}
                        size="xs"
                        onChange={(e) => {
                            const value = e.target.value;
                            setNewTask((prev) => ({ ...prev, title: value }));
                            setCurrentColumnId(column?.id);
                            setFieldValue('card_title', value);
                            setFieldValue('card_slug', generateSlug(value));
                            setFieldValue('column_id', column?.id);
                        }}
                        style={{
                            caretColor: 'var(--zenboards-primary-color)',
                            outline: 'none',
                            border: 'none',
                        }}
                    />

                    <Flex align="center" gap="6px">
                        {/* Rgiht now commented. Will be used later */}
                        {/* Assignees picker button */}
                        {/* <Box position="relative">
                                <Button
                                    aria-label="Assign"
                                    size="xs"
                                    color="var(--zenboards-text-color)"
                                    borderRadius="4px"
                                    border="1px solid var(--zenboards-border-color)"
                                    bg="#fff"
                                    onClick={() => setOpenAddMembers(!openAddMembers)}
                                    leftIcon={<FiUserPlus />}
                                >
                                    <FiUserPlus />
                                </Button>
                                {openAddMembers && (
                                    <SelectAndAddMembers
                                    members={filteredMembers}
                                    setSearchQuery={setSearchQuery}
                                    assignees={newTask?.assignees}
                                    setIsOpen={setOpenAddMembers}
                                    suffix={openAddMembers ? 'task-modal' : 'task-modal-right'}
                                    addAction={addAssigneeLocal}
                                    removeAction={removeAssigneeLocal}
                                    top="43px"
                                    left="-85px"
                                    />
                                )}
                            </Box> */}

                        {/* Date picker */}
                        <Box position="relative">
                            {/* <Button
                                aria-label="Date"
                                size="xs"
                                color="var(--zenboards-text-color)"
                                borderRadius="4px"
                                border="1px solid var(--zenboards-border-color)"
                                bg="#fff"
                                onClick={() => setOpenAddDate((p) => !p)}
                                leftIcon={<FiCalendar />}
                            >
                                <FiCalendar />
                            </Button>
                            {(openAddDate && openTaskInput) && (
                                <CustomDateDropdown
                                setIsOpen={setOpenAddDate}
                                columnIndex={columnIndex}
                                onDateChange={(dateVal) => {
                                    setNewTask((prev) => ({ ...prev, dueDate: dateVal }));
                                    setFieldValue('due_date', dateVal);
                                    setFieldValue('column_id', column?.id);
                                }}
                                top="43px"
                                left="-85px"
                                />
                            )} */}
                        </Box>

                        {/* Priority select */}
                        <Menu.Root>
                            <Menu.Trigger asChild>
                                <Button
                                    aria-label="Priority"
                                    size="xs"
                                    color="var(--zenboards-text-color)"
                                    borderRadius="4px"
                                    height="auto"
                                    padding={1}
                                    border="1px solid var(--zenboards-border-color)"
                                    bg="transparent"
                                >
                                    {/* {newTask?.priority
                                        ? newTask?.priority.charAt(0).toUpperCase() + newTask?.priority.slice(1)
                                        : <FiFlag />} */}
                                    <FiFlag />
                                </Button>
                            </Menu.Trigger>

                            <Portal>
                                <Menu.Positioner>
                                    <Menu.Content minW="180px" p="4px">
                                        <Menu.Item
                                            value="high"
                                            onClick={() => {
                                                setNewTask(prev => ({ ...prev, priority: 'high' }));
                                                setFieldValue('priority', 'high');
                                                setFieldValue('column_id', column?.id);
                                            }}
                                        >
                                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                                                <CiFlag1 />
                                                <Text as="span" color="#C9372C">{__('High', 'zenboards')}</Text>
                                            </span>
                                        </Menu.Item>

                                        <Menu.Item
                                            value="medium"
                                            onClick={() => {
                                                setNewTask(prev => ({ ...prev, priority: 'medium' }));
                                                setFieldValue('priority', 'medium');
                                                setFieldValue('column_id', column?.id);
                                            }}
                                        >
                                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                                                <CiFlag1 />
                                                <Text as="span" color="#E2B203">{__('Medium', 'zenboards')}</Text>
                                            </span>
                                        </Menu.Item>

                                        <Menu.Item
                                            value="low"
                                            onClick={() => {
                                                setNewTask(prev => ({ ...prev, priority: 'low' }));
                                                setFieldValue('priority', 'low');
                                                setFieldValue('column_id', column?.id);
                                            }}
                                        >
                                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                                                <CiFlag1 />
                                                <Text as="span" color="#454F59">{__('Low', 'zenboards')}</Text>
                                            </span>
                                        </Menu.Item>
                                    </Menu.Content>
                                </Menu.Positioner>
                            </Portal>
                        </Menu.Root>

                        {/* Actions */}
                        <Button
                            size="xs"
                            bg="var(--zenboards-border-color)"
                            color="#454F59"
                            onClick={(e) => {
                                e.stopPropagation();
                                setOpenTaskInput(false);
                                setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                            }}
                            padding="2px 8px"
                            height="auto"
                            boxShadow="0 0 0 1px #CBD1D7 inset;"
                        >
                            {__('Cancel', 'zenboards')}
                        </Button>
                        <Button
                            size="xs"
                            bg="var(--zenboards-primary-color)"
                            color="#FFF"
                            isDisabled={isSubmitting || !newTask?.title}
                            onClick={() => {
                                setFieldValue('assignees', newTask?.assignees);
                                setFieldValue('priority', newTask?.priority || null);
                                setFieldValue('due_date', newTask?.dueDate || null);
                                setFieldValue('column_id', column?.id);
                                handleSubmit();
                                setOpenTaskInput(false);
                                setNewTask({ title: '', assignees: [], priority: '', dueDate: null });
                            }}
                            padding="2px 8px"
                            height="auto"
                        >
                            {__('Save', 'zenboards')}
                        </Button>
                    </Flex>
                </Flex>
            </Box>

            {/* Assignees (15%) */}
            <Box flexBasis="15%" flexShrink={0} position="relative">
                <AvatarGroup size="sm" max={4}>
                    {newTask?.assignees.map((member) => (
                        <Avatar
                            key={member?.ID || member?.id}
                            name={member?.name || 'User'}
                            src={member?.src ? member.src : `${plugin_root_url}/assets/images/avatar_placeholder.png`}
                        />
                    ))}
                </AvatarGroup>
            </Box>

            {/* Date (15%) */}
            <Box flexBasis="15%" flexShrink={0} position="relative">
                <Text fontSize="sm" color="gray.700">{formatDate(newTask?.dueDate)}</Text> {/* Date is not showing here */}
            </Box>

            {/* Priority (15%) */}
            <Box flexBasis="15%" flexShrink={0}>
                <Flex align="center" gap="6px">
                    {newTask?.priority ? <CiFlag1 /> : null}
                    <Text fontSize="sm" color="gray.700">
                        {newTask?.priority
                            ? newTask?.priority.charAt(0).toUpperCase() + newTask?.priority.slice(1)
                            : ''}
                    </Text>
                </Flex>
            </Box>
        </Flex>
    )
};

export default ListRow;
