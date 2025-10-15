import { Button, Flex, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import React from 'react';
import { FaRegCalendarAlt } from 'react-icons/fa';

const CardDate = ({
    setOpenAddDate,
    setOpenAddDateFromRight,
    cardData
}) => {
    return (
        <Flex alignItems="center">
            <Flex gap={2} alignItems="center" minWidth="140px">
                <FaRegCalendarAlt />
                <Text
                    fontSize="14px"
                    fontWeight="600"
                    color="var(--zenboards-text-color)"
                >
                    {__("Date", "zenboards")}
                </Text>
            </Flex>

            <Button
                fontSize="12px"
                fontWeight={cardData?.due_date ? "700" : "500"}
                color={cardData?.due_date ? "white" : "#A2ADB9"}
                bg={cardData?.due_date ? "red" : "transparent"}
                height="auto"
                width="100px"
                maxWidth="100px"
                display="flex"
                justifyContent={cardData?.due_date ? 'center' : 'flex-start'}
                lineHeight="16px"
                padding="8px 4px"
                flexGrow={1}
                onClick={() => { setOpenAddDate(false); setOpenAddDateFromRight(true) }}
            >
                {cardData?.due_date ? cardData?.due_date : __("Set Dates", "zenboards")}
            </Button>
        </Flex>
    );
};

export default CardDate;