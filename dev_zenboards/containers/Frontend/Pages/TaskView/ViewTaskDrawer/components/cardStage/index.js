import React, { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import Select from 'react-select';
import { CustomOption, CustomSingleValue, PriorityPlaceholder } from '@ZBComponents/ZenSelect';
import { capitalizeFirstLetter } from '@ZBUtils/helper';
import { moveCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import { useDispatch } from 'react-redux';
import { Icon } from '@chakra-ui/react';

//icons
import { RiArrowDownSLine } from 'react-icons/ri';

export default function CardStage({
    currentBoard,
    cardData,
    isBacklog = false
}) {
    const [positionOptions, setPositionOptions] = useState([]);
    const [cardStagePosition, setCardStagePosition] = useState({
        column_id: "",
        sort_order: 0
    });

    const dispatch = useDispatch();

    useEffect(() => {
        if (!cardStagePosition?.column_id || !currentBoard) return;

        const columnId = Number(cardStagePosition.column_id);
        const targetColumn = currentBoard?.columns?.find(
            (col) => Number(col.id) === columnId
        );

        if (!targetColumn) {
            setPositionOptions([]);
            return;
        }

        const totalCards = targetColumn.cards?.length ?? 0;
        const options = Array.from({ length: totalCards + 1 }, (_, i) => ({
            value: i + 1,
            label: i + 1,
        }));

        setPositionOptions(options);
    }, [cardStagePosition?.column_id, currentBoard]);

    const currentSprint = currentColumn?.sprints?.find((sprint) => sprint.id === cardData.sprint_id);
    const currentColumn = currentBoard?.columns?.find((column) => column.id === cardData.column_id);

    const stageOptions = isBacklog ? currentBoard?.sprints?.map((sprint) => ({ value: sprint.id, label: sprint.title }))
        : currentBoard?.columns?.map((column) => ({
            value: column.id,
            label: column.title,
        }));

    const defaultValue = isBacklog && currentSprint ?
        {
            value: currentSprint.id,
            label: currentSprint.title,
        } 
        : isBacklog ? {
            value: 'backlog',
            label: 'Backlog',
        }
        : {
            value: currentColumn?.id,
            label: currentColumn?.title,
        };
    return (
        <>
            <Select
                name='move_task.column_id'
                options={stageOptions}
                placeholder={<>
                    {currentBoard?.columns?.find(column => column?.id === cardData?.column_id)?.title ? (
                        __(capitalizeFirstLetter(currentBoard?.columns?.find(column => column?.id === cardData?.column_id)?.title), "zenboards")
                    ) : (
                        __("Move card", "zenboards")
                    )}
                    <Icon as={RiArrowDownSLine} size="sm" />
                </>}
                classNamePrefix="zenboards-select"
                className="zenboards-select zenboards-select--clear"
                components={{
                    Option: CustomOption,
                    SingleValue: CustomSingleValue,
                    Placeholder: PriorityPlaceholder
                }}
                onChange={(option) => {
                    setCardStagePosition({
                        ...cardStagePosition,
                        column_id: option.value
                    })
                    dispatch(moveCard({
                        column_id: option.value,
                        card_id: cardData.id,
                        board_id: Number(cardData.board_id),
                    }))
                }}
                defaultValue={defaultValue}
            />
        </>
    );
};
