import React, { useState } from 'react';
import { Button, Flex, Icon, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { FaRegCalendarAlt } from 'react-icons/fa';
import CustomDateDropdown from '../../CustomDateSelector';
import { useFormikContext } from 'formik';

const CardDate = ({
    cardData,
}) => {
    const [isOpenAddDate, setOpenAddDate] = useState(false);
    const [isOpenAddDateFromRight, setOpenAddDateFromRight] = useState(false);
    const {values} = useFormikContext();

    return (
        <Flex alignItems="center" mb={2}>
            <Flex gap={2} alignItems="center" minWidth="140px">
                <Icon as={FaRegCalendarAlt} boxSize="16px" />
                <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">
                    {__("Date", "zenboards")}
                </Text>
            </Flex>

            <Text color="#586774" fontSize="12px" lineHeight="16px" fontWeight="500" cursor="pointer" p="8px 4px"
                onClick={() => { setOpenAddDate(false); setOpenAddDateFromRight(true) }}
            >
                {values?.due_date ? values?.due_date : __("Set Dates", "zenboards")}
            </Text>
            
            {(isOpenAddDate || isOpenAddDateFromRight) && (
                <CustomDateDropdown
                    setIsOpen={isOpenAddDate ? setOpenAddDate : setOpenAddDateFromRight}
                    cardData={cardData}
                    top={'27%'}
                    left={'164px'}
                    dropDownType={'drawerView'}
                />
            )}
        </Flex>
    );
};

export default CardDate;
