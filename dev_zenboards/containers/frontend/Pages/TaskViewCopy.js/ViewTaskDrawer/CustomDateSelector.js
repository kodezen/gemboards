import React, { useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Input, Separator, Text } from '@chakra-ui/react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { formatDateForTaskDetails } from '@ZBUtils/helper';
import { useFormikContext } from 'formik';
import { useClickOutside } from '@ZBHooks/index';

const CustomDateDropdown = ({ setIsOpen, top, left, dropDownType }) => {
    const containerRef = useRef(null);
    useClickOutside(containerRef, () => setIsOpen(false));
    const { setFieldValue, handleSubmit, values } = useFormikContext();

    const initial = values?.due_date && !isNaN(new Date(values.due_date))
        ? new Date(values.due_date)
        : null;

    const [tempDate, setTempDate] = useState(initial);

    const handleSave = async () => {
        if (tempDate) {
            setFieldValue('due_date', formatDateForTaskDetails(tempDate));
        }

        if (dropDownType !== 'create-task') handleSubmit();
        setIsOpen(false);
    };

    return (
        <Flex
            flexDirection="column"
            width="268px"
            borderRadius="4px"
            padding="12px 0"
            borderWidth="1px"
            position="absolute"
            top={top ?? '270px'}
            left={left ?? '270px'}
            zIndex="9999"
            bg="#FFF"
            boxShadow="var(--zenboards-box-shadow)"
            ref={containerRef}
        >
            <Flex alignItems="center" justifyContent="space-between" gap="4px" height="auto" borderBottom="1px solid var(--zenboards-border-color)" padding="0 12px 16px 12px" mb={4}>
                <Text
                    fontSize="14px"
                    fontWeight="500"
                    lineHeight="16px"
                >
                    {__('Due Date', 'zenboards')}
                </Text>
                <Input
                    value={tempDate ? formatDateForTaskDetails(tempDate) : ''}
                    readOnly
                    placeholder={__('No date added', 'zenboards')}
                    border="none"
                    padding="0"
                    textAlign="end"
                    height="auto"
                    width="50%"
                    style={{ caretColor: 'var(--zenboards-primary-color)', outlineColor: 'transparent' }}
                />
            </Flex>

            <DatePicker
                selected={tempDate}
                onChange={(date) => setTempDate(date)}
                dateFormat="yyyy-MM-dd"
                inline
            />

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
                    border="1px solid var(--zenboards-border-color)"
                    onClick={() => {
                        setTempDate(null);
                        setFieldValue('due_date', "");
                    }}
                >
                    {__('Remove', 'zenboards')}
                </Button>

                <Button
                    width="calc(50% - 6px)"
                    size="xs"
                    fontSize="12px"
                    fontWeight="500"
                    lineHeight="16px"
                    padding="8px 10px"
                    bg="var(--zenboards-primary-color)"
                    color="#fff"
                    onClick={handleSave}
                >
                    {__('Save', 'zenboards')}
                </Button>
            </Flex>
        </Flex>
    );
};

export default CustomDateDropdown;
