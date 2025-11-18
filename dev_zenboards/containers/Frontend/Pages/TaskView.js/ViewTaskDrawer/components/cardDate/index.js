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
                <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">
                    {__("Date", "zenboards")}
                </Text>
            </Flex>

            <Text
                color="gray.400" 
                fontSize="14px" 
                lineHeight="16px" 
                fontWeight="500"
                cursor="pointer"
                onClick={() => { setOpenAddDate(false); setOpenAddDateFromRight(true) }}
            >
                {cardData?.due_date ? cardData?.due_date : __("Set Dates", "zenboards")}
            </Text>
            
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