import React from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Menu, Portal } from '@chakra-ui/react';
import { IoFlagSharp } from 'react-icons/io5';
import { commonBtn } from '../../../../assets/scss/chakra';

const ColumnCardPriority = ({ priorityOptions, priorityValue, setFieldValue, handleSubmit, isListTab, btnStyles }) => {
    return (
        <Menu.Root>
            <Menu.Trigger asChild>
                <Button
                    variant="outline"
                    size="xs"
                    color="var(--zenboards-font-black)"
                    borderRadius="4px"
                    border="none"
                    {...commonBtn}
                    {...btnStyles}
                    justifyContent="flex-start"
                >
                    {priorityOptions.find(opt => opt.value === priorityValue)?.label || (
                        <>
                            <IoFlagSharp /> {isListTab && __('Select Priority', 'zenboards')}
                        </>
                    )}
                </Button>
            </Menu.Trigger>
            <Portal>
                <Menu.Positioner>
                    <Menu.Content>
                        {priorityOptions.map((option) => (
                            <Menu.Item
                                key={option.value}
                                value={option.value}
                                onClick={() => {
                                    setFieldValue('priority', option.value);
                                    handleSubmit();
                                }}
                            >
                                {option?.label}
                            </Menu.Item>
                        ))}
                    </Menu.Content>
                </Menu.Positioner>
            </Portal>
        </Menu.Root>
    );
};

export default ColumnCardPriority;
