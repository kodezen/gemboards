import React from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Icon } from '@chakra-ui/react';
import CustomDateDropdown from '@GemBoardsContainers/frontend/Pages/TaskView/ViewTaskDrawer/CustomDateSelector';
import { RxCalendar } from 'react-icons/rx';
import moment from "moment";
import { commonBtn } from '../../../../assets/scss/chakra';
import { useParams } from 'react-router-dom';

const ColumnCardDate = ({ dueDate, setOpenAddDate, isOpenAddDate, columnIndex, cardIndex, formCard, btnStyles }) => {
    const { boardId } = useParams();
    const scrumTabGridView = localStorage.getItem(`zb-board-scrum-${boardId}`) === "ActiveSprint";
    const kanbanTabGridView = localStorage.getItem(`zb-board-kanban-${boardId}`) === "Grid";
    const scrumTabBacklogView = localStorage.getItem(`zb-board-scrum-${boardId}`) === "Backlog";
    const kanbanTabListView = localStorage.getItem(`zb-board-kanban-${boardId}`) === "List";
    const notShowView = !kanbanTabGridView || !scrumTabGridView;
    const showGridView = kanbanTabGridView || scrumTabGridView;
    const showListView = kanbanTabListView || scrumTabBacklogView;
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
                <Icon as={RxCalendar} boxSize="16px" /> {dueDate ? moment(dueDate).format("MMM DD") : showListView ? __("Set Dates", "gemboards") : null}
            </Button>

            {isOpenAddDate && (
                <CustomDateDropdown
                    setIsOpen={setOpenAddDate}
                    columnIndex={columnIndex}
                    cardIndex={cardIndex}
                    cardData={formCard}
                    top={showListView ? "100%" : "45%"}
                    left={showListView ? "60%" : "0"}
                    dropDownType={'listView'}
                />
            )}
        </>
    );
};

export default ColumnCardDate;
