import React, { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Input, Separator, Text } from '@chakra-ui/react';
import { formatDateForTaskDetails } from '@GemBoardsUtils/helper';
import { useFormikContext } from 'formik';
import { useClickOutside } from '@GemBoardsHooks/index';
import DateTimePicker from '@GemBoardsComponents/DateTimePicker';

const CustomDateDropdown = ({ setIsOpen, top, left, dropDownType }) => {
    const containerRef = useRef(null);
    useClickOutside(containerRef, () => setIsOpen(false));
    const { setFieldValue, handleSubmit, values } = useFormikContext();
    const [date, setDate] = useState(values?.due_date ? new Date(values?.due_date) : new Date());

    const formatDateToYYYYMMDD = (dateObj) => {
        console.log({dateObj});
        if (!dateObj) return '';
        const d = new Date(dateObj);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    };
    
    console.log(formatDateToYYYYMMDD(date));

    const handleSave = async () => {
        setFieldValue('due_date', formatDateToYYYYMMDD(date));

        if (dropDownType !== 'create-task') handleSubmit();
        setIsOpen(false);
    };

    const handleValueChange = (newValue) => {
        setDate(newValue.endDate instanceof Date ? newValue.endDate : new Date(newValue.endDate));
    }

    useEffect(() => {
        const hiddenInput = containerRef.current?.querySelector('input');
        if (hiddenInput) {
            hiddenInput.focus();
        }
    }, []);

    return (
        <Flex
            flexDirection="column"
            width="340px"
            borderRadius="4px"
            padding="12px 0"
            borderWidth="1px"
            position="absolute"
            top={top ?? '270px'}
            left={left ?? '270px'}
            zIndex="9999"
            bg="#FFF"
            boxShadow="var(--gemboards-box-shadow)"
            ref={containerRef}
        >
            <Flex alignItems="center" justifyContent="space-between" gap="4px" height="auto" borderBottom="1px solid var(--gemboards-border-color)" padding="0 12px 16px 12px">
                <Text
                    fontSize="14px"
                    fontWeight="500"
                    lineHeight="16px"
                >
                    {__('Due Date', 'gemboards')}
                </Text>
                <Input
                    value={formatDateForTaskDetails(values?.due_date)}
                    readOnly
                    placeholder={__('No date added', 'gemboards')}
                    border="none"
                    padding="0"
                    textAlign="end"
                    height="auto"
                    width="50%"
                    style={{ caretColor: 'var(--gemboards-primary-color)', outlineColor: 'transparent' }}
                />
            </Flex>

            <Box p="0 12px">
                <DateTimePicker
                    value={date}
                    onChange={handleValueChange}
                    primaryColor="blue"
                    variant='auto-show'
                />
            </Box>

            <Separator width="100%" m="16px 0" />

            <Flex gap="12px" alignItems="center" width="100%" padding="0 12px">
                <Button
                    width="calc(50% - 6px)"
                    variant="plain"
                    size="xs"
                    fontSize="12px"
                    fontWeight="500"
                    lineHeight="16px"
                    padding="8px 10px"
                    border="1px solid var(--gemboards-border-color)"
                    onClick={() => {
                        setFieldValue('due_date', "");
                    }}
                >
                    {__('Remove', 'gemboards')}
                </Button>

                <Button
                    width="calc(50% - 6px)"
                    size="xs"
                    fontSize="12px"
                    fontWeight="500"
                    lineHeight="16px"
                    padding="8px 10px"
                    bg="var(--gemboards-primary-color)"
                    color="#fff"
                    onClick={handleSave}
                >
                    {__('Save', 'gemboards')}
                </Button>
            </Flex>
        </Flex>
    );
};

export default CustomDateDropdown;
