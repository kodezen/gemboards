import React, { useState } from 'react';
import { Flex, Icon, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import CustomDateDropdown from '../../CustomDateSelector';
import moment from 'moment';
import { useFormikContext } from 'formik';
import { calendar } from '../../../../../../../../assets/staticIcons';
import { fontBold } from '../../../../../../../../assets/scss/chakra';

const CardDate = ({
    cardData,
    top,
    left = '164px',
}) => {
    const [isOpenAddDate, setOpenAddDate] = useState(false);
    const [isOpenAddDateFromRight, setOpenAddDateFromRight] = useState(false);
    const {values} = useFormikContext();

    return (
        <Flex alignItems="center" padding="6px 0">
            <Flex gap={2} alignItems="center" minWidth="140px">
                <Icon boxSize="16px">{calendar}</Icon>
                <Text {...fontBold}>
                    {__("Date", "gemboards")}
                </Text>
            </Flex>

            <Text {...fontBold} cursor="pointer" 
                onClick={() => { setOpenAddDate(false); setOpenAddDateFromRight(true) }}
            >
                {values?.due_date ? moment(values?.due_date).format('MMM DD, YYYY') : __("Set Dates", "gemboards")}
            </Text>
            
            {(isOpenAddDate || isOpenAddDateFromRight) && (
                <CustomDateDropdown
                    setIsOpen={isOpenAddDate ? setOpenAddDate : setOpenAddDateFromRight}
                    cardData={cardData}
                    top={top}
                    left={left}
                    dropDownType={'drawerView'}
                />
            )}
        </Flex>
    );
};

export default CardDate;
