import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import CreateSprint from './Components/CreateSprint';
import StartSprint from './Components/StartSprint';
import CompleteSprint from './Components/CompleteSprint';
import { getDateAfterWeeks, getLocalTime } from './helper';

const SprintManagement = ({
    isOpen = false,
    onClose,
    currentBoard,
    currentColumnId = null,
    isNew,
    setIsNew,
}) => {
    const [dateTime, setDateTime] = useState({
        duration: '1',
        startDate: new Date(),
        startTime: getLocalTime(),
        endDate: getDateAfterWeeks(1),
        endTime: getLocalTime(),
    });
    
    const currentSprint = currentBoard?.sprints.find(column => Number(column.id) === Number(currentColumnId));
    console.log({currentColumnId, currentSprint});

    const getInitialValues = () => {
        if (currentSprint && !isNew) {
            const { cards, ...restSprint } = currentSprint;
            console.log({restSprint});
            return {
                ...restSprint,
                start_date: restSprint?.start_date ? restSprint?.start_date : new Date(),
                end_date: restSprint?.end_date ? restSprint?.end_date : new Date(),
            };
        }
        return {
            project_id: currentBoard?.project_id,
            board_id: currentBoard?.id,
            title: `SCRUM Sprint ${!currentBoard?.sprints?.length ? 1 : currentBoard?.sprints?.length + 1}`,
            start_date: "",
            end_date: "",
            goal: "",
        }
    };

    const getModalType = () => {
        // if (isNew) {
        //     return 'create';
        // }
        if (currentSprint?.is_active) {
            return 'complete';
        }
        // if (currentSprint && !currentSprint?.is_active && !currentSprint?.is_completed) {
        //     return 'start';
        // }
        // if (currentSprint?.is_active && !isNew) {
        //     return 'complete';
        // }
        if (currentSprint && !currentSprint?.is_active && !currentSprint?.is_completed && !isNew) {
            return 'start';
        }
        return 'create';
    };
    // console.log({currentSprint});

    const modalType = getModalType();

    const currentBoardSprints = currentBoard?.sprints ?? [];

    const completeSprintOptions = [
        ...currentBoardSprints
            .filter(sprint => sprint.id !== currentSprint?.id)
            .map(sprint => ({ label: sprint.title, value: sprint.id })),
        { label: __('Backlog', 'zenboards'), value: 'backlog' },
        { label: __('New Sprint', 'zenboards'), value: 'new_sprint' },
    ];

    const handleClose = () => {
        setIsNew(false);
        onClose();
    };

    const dateAccordingToWeek = (week) => {
        if (week === 'custom') {
            setDateTime({
                ...dateTime,
                duration: week,
            })
        } else {
            setDateTime({
                ...dateTime,
                duration: week,
                endDate: getDateAfterWeeks(week),
            })
        }
    };

    if (modalType === 'start') {
        return (
            <StartSprint
                isOpen={isOpen}
                onClose={handleClose}
                currentBoard={currentBoard}
                currentSprint={currentSprint}
                getInitialValues={getInitialValues}
                dateTime={dateTime}
                setDateTime={setDateTime}
                dateAccordingToWeek={dateAccordingToWeek}
            />
        );
    }

    if (modalType === 'complete') {
        return (
            <CompleteSprint
                isOpen={isOpen}
                onClose={handleClose}
                currentSprint={currentSprint}
                currentBoard={currentBoard}
                completeSprintOptions={completeSprintOptions}
                getInitialValues={getInitialValues}
            />
        );
    }

    return (
        <CreateSprint
            isOpen={isOpen}
            onClose={handleClose}
            currentBoard={currentBoard}
            getInitialValues={getInitialValues}
            dateTime={dateTime}
            setDateTime={setDateTime}
            dateAccordingToWeek={dateAccordingToWeek}
        />
    );
};

export default SprintManagement;