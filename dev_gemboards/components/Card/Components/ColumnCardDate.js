import React from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Icon } from '@chakra-ui/react';
import CustomDateDropdown from '@GemBoardsContainers/frontend/Pages/TaskView/ViewTaskDrawer/CustomDateSelector';
import { RxCalendar } from 'react-icons/rx';
import moment from "moment";
import { commonBtn } from '../../../../assets/scss/chakra';

const ColumnCardDate = ({ dueDate, setOpenAddDate, isOpenAddDate, columnIndex, cardIndex, formCard, kanbanTabGridView, btnStyles}) => {
    return (
        <>
            <Button
                variant="outline"
                size="xs"
                color="var(--gemboards-font-color)"
                borderRadius="4px"
                border="none"
                {...commonBtn}
                {...btnStyles}
                justifyContent={dueDate ? 'center' : 'flex-start'}
                onClick={() => { setOpenAddDate(prev => !prev); }}
            >
                <Icon as={RxCalendar} boxSize="16px" /> {dueDate ? moment(dueDate).format("MMM DD") : kanbanTabGridView ? __("Set Dates", "gemboards") : null}
            </Button>

            {isOpenAddDate && (
                <CustomDateDropdown
                    setIsOpen={setOpenAddDate}
                    columnIndex={columnIndex}
                    cardIndex={cardIndex}
                    cardData={formCard}
                    top={kanbanTabGridView ? "100%" : "45%"}
                    left={kanbanTabGridView ? "60%" : "0"}
                    dropDownType={'listView'}
                />
            )}
        </>
    );
};

export default ColumnCardDate;
