import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Input, Text } from '@chakra-ui/react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { formatDateForTaskDetails } from '@ZBUtils/helper';
import { useFormikContext } from 'formik';
import { RiCloseLargeLine } from "react-icons/ri";

const CustomDateDropdown = ({ setIsOpen, top, left, dropDownType }) => {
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
            gap="8px"
            width="268px"
            borderRadius="4px"
            padding="12px"
            borderWidth="1px"
            position="absolute"
            top={top ?? '270px'}
            left={left ?? '270px'}
            zIndex="9999"
            bg="#FFF"
            boxShadow="0 0 1px 0 rgba(20, 26, 36, 0.30), 0 4px 8px 0 rgba(20, 26, 36, 0.10)"
        >
            {/* Header */}
            <Flex justifyContent="space-between" alignItems="center">
                <Text fontSize="14px" fontWeight="600">
                    {__('Select Due Date', 'zenboards')}
                </Text>
                <Button
                    variant="ghost"
                    padding="2px"
                    size="xs"
                    onClick={() => setIsOpen(false)}
                >
                    <RiCloseLargeLine />
                </Button>
            </Flex>

            {/* Date Picker */}
            <DatePicker
                selected={tempDate}
                onChange={(date) => setTempDate(date)}      // ✅ local state only
                dateFormat="yyyy-MM-dd"
                inline
            />

            {/* Due Date */}
            <Flex gap="4px" flexDirection="column">
                <Text fontSize="14px" fontWeight="600">
                    {__('Due Date', 'zenboards')}
                </Text>
                <Flex gap="4px">
                    <Input
                        width="50%"
                        value={tempDate ? formatDateForTaskDetails(tempDate) : ''}
                        readOnly
                        placeholder="YYYY-MM-DD"
                    />
                </Flex>
            </Flex>

            <Flex gap="4px" alignItems="center" flexDirection="column" width="100%">
                <Button
                    width="100%"
                    size="xs"
                    variant="solid"
                    bg="var(--zenboards-primary-color)"
                    onClick={handleSave}
                >
                    {__('Save', 'zenboards')}
                </Button>
                <Button
                    width="100%"
                    size="xs"
                    variant="outline"
                    onClick={() => {
                        setTempDate(null);
                        setFieldValue('due_date', "");
                    }}
                >
                    {__('Remove', 'zenboards')}
                </Button>
            </Flex>
        </Flex>
    );
};

export default CustomDateDropdown;
