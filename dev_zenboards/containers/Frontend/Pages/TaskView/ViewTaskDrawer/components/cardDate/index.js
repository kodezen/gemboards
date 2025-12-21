import React, { useState } from 'react';
import { Flex, Icon, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import CustomDateDropdown from '../../CustomDateSelector';
import { calendar } from '../../../../../../../../assets/staticIcons';
import moment from 'moment';
import { fontBold } from '../../../../../../../../assets/scss/chakra';

const CardDate = ({
    cardData,
}) => {
    const [isOpenAddDate, setOpenAddDate] = useState(false);
    const [isOpenAddDateFromRight, setOpenAddDateFromRight] = useState(false);

    return (
        <Flex alignItems="center" padding="6px 0">
            <Flex gap={2} alignItems="center" minWidth="140px">
                <Icon boxSize="16px">{calendar}</Icon>
                <Text {...fontBold}>
                    {__("Date", "zenboards")}
                </Text>
            </Flex>

            <Text {...fontBold} cursor="pointer" 
                onClick={() => { setOpenAddDate(false); setOpenAddDateFromRight(true) }}
            >
                {cardData?.due_date ? moment(cardData?.due_date).format('MMM DD, YYYY') : __("Set Dates", "zenboards")}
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
