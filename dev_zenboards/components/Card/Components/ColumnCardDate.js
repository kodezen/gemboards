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
                variant="outline"
                size="xs"
                color="var(--zenboards-font-color)"
                borderRadius="4px"
                height="auto"
                padding={1}
                border="none"
                minWidth="auto"
                justifyContent={dueDate ? 'center' : 'flex-start'}
                onClick={() => { setOpenAddDate(prev => !prev); }}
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
