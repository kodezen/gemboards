import React, { useState } from 'react';
import { Button, Flex, Icon, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { FaRegCalendarAlt } from 'react-icons/fa';
import CustomDateDropdown from '../../CustomDateSelector';

const CardDate = ({
    cardData,
}) => {
    const [isOpenAddDate, setOpenAddDate] = useState(false);
    const [isOpenAddDateFromRight, setOpenAddDateFromRight] = useState(false);

    return (
        <Flex alignItems="center">
            <Flex gap={2} alignItems="center" minWidth="140px">
                <Icon as={FaRegCalendarAlt} boxSize="16px" />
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
            {(isOpenAddDate || isOpenAddDateFromRight) && (
                <CustomDateDropdown
                    setIsOpen={isOpenAddDate ? setOpenAddDate : setOpenAddDateFromRight}
                    cardData={cardData}
                    top={'13%'}
                    left={'34%'}
                    dropDownType={'drawerView'}
                />
            )}
        </Flex>
    );
};

export default CardDate;