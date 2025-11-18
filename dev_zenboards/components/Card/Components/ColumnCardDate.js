import React from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Icon } from '@chakra-ui/react';
import CustomDateDropdown from '@ZBContainers/Frontend/Pages/TaskView.js/ViewTaskDrawer/CustomDateSelector';
import { RxCalendar } from 'react-icons/rx';
import moment from "moment";

const ColumnCardDate = ({ dueDate, setOpenAddDate, isOpenAddDate, columnIndex, cardIndex, formCard, isListTab, }) => {
    return (
        <>
            <Button
                fontSize="12px"
                bg={"transparent"}
                height="auto"
                width="fit-content"
                display="flex"
                justifyContent={dueDate ? 'center' : 'flex-start'}
                lineHeight="16px"
                padding="0px"
                onClick={() => { setOpenAddDate(prev => !prev); }}
                variant="plain"
            >
                <Icon as={RxCalendar} boxSize="16px" /> {dueDate ? moment(dueDate).format("MMM DD") : isListTab ? __("Set Dates", "zenboards") : null}
            </Button>

            {isOpenAddDate && (
                <CustomDateDropdown
                    setIsOpen={setOpenAddDate}
                    columnIndex={columnIndex}
                    cardIndex={cardIndex}
                    cardData={formCard}
                    top={isListTab ? "100%" : "45%"}
                    left={isListTab ? "60%" : "0"}
                    dropDownType={'listView'}
                />
            )}
        </>
    );
};

export default ColumnCardDate;
