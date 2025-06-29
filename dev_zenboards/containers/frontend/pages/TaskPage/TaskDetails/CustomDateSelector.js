import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Input, Text } from '@chakra-ui/react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { CrossIcon } from '../../../../../../assets/StaticIcons';
import { formatDateForTaskDetails, formatTimeAMPM } from '@ZUtils/helper';
import { useFormikContext } from 'formik';
import { combineDateTimeToISO } from './helper';

const CustomDateDropdown = ({ setIsOpen, columnIndex, cardIndex, cardData }) => {
    const { setFieldValue, handleSubmit, values } = useFormikContext();
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(null);

    const onChange = (dates) => {
        const [start, end] = dates;
        setStartDate(start);
        setEndDate(end);
    };

    const handleSave = () => {
        setFieldValue(`columns[${columnIndex}].cards[${cardIndex}].card_data.started_date`, combineDateTimeToISO({dateParam: formatDateForTaskDetails(startDate), time: formatTimeAMPM(startDate)}));
        setFieldValue(`columns[${columnIndex}].cards[${cardIndex}].card_data.due_date`, combineDateTimeToISO({dateParam: formatDateForTaskDetails(endDate), time: formatTimeAMPM(endDate)}));
        setFieldValue('task_id', cardData.task_id);
        handleSubmit();
        setIsOpen(false);
    }

    const handleRemove = () => {
        setFieldValue(`columns[${columnIndex}].cards[${cardIndex}].date_time.startDate`, "");
        setFieldValue(`columns[${columnIndex}].cards[${cardIndex}].date_time.endDate`, "");
        setFieldValue(`columns[${columnIndex}].cards[${cardIndex}].date_time.time`, "");
        setFieldValue('task_id', cardData.task_id);
        handleSubmit();
        setIsOpen(false);
    }

    return (
        <Flex
            flexDirection="column"
            gap="8px"
            width="268px"
            borderRadius="8px"
            padding="12px"
            borderWidth="1px"
            position="absolute"
            top="236px"
            left="46px"
            zIndex="9999"
            bg="#FFF"
            boxShadow="0px 0px 1px 0px rgba(20, 26, 36, 0.30), 0px 2px 4px 0px rgba(20, 26, 36, 0.10)"
        >
            {/* Header */}
            <Flex justifyContent="space-between" alignItems="center">
                <Text fontSize="14px" fontWeight="600">{__("Select Date", "zenboards")}</Text>
                <Button variant="ghost" padding="2px" size="xs" onClick={() => setIsOpen(false)}>
                    <CrossIcon />
                </Button>
            </Flex>

            <DatePicker
                selected={startDate}
                onChange={onChange}
                startDate={startDate}
                endDate={endDate}
                dateFormat="yyyy-MM-dd"
                selectsRange
                inline
            />

            <Flex gap="4px" flexDirection="column">
                <Text fontSize="14px" fontWeight="600">{__("Start Date", "zenboards")}</Text>
                <Input
                    width="50%"
                    placeholder="Start Date"
                    defaultValue={formatDateForTaskDetails(startDate)}
                />
            </Flex>

            <Flex gap="4px" flexDirection="column">
                <Text fontSize="14px" fontWeight="600">{__("End Date", "zenboards")}</Text>
                <Flex gap="4px">
                    <Input
                        width="50%"
                        placeholder="Start Date"
                        defaultValue={formatDateForTaskDetails(endDate)}
                    />
                    <Input
                        width="50%"
                        placeholder="Start Date"
                        defaultValue={formatTimeAMPM(endDate)}
                    />
                </Flex>
            </Flex>

            <Flex gap="4px" alignItems="center" flexDirection="column" width="100%">
                <Button width="100%" size="xs" variant="solid" bg="var(--zenboards-primary-color)" onClick={handleSave}>{__("Save", "zenboards")}</Button>
                <Button width="100%" size="xs" variant="outline" onClick={handleRemove}>{__("Remove", "zenboards")}</Button>
            </Flex>
        </Flex>
    );
};

export default CustomDateDropdown;