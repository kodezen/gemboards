import React, { useState, useEffect } from 'react';
import { __, sprintf } from '@wordpress/i18n';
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
    isBacklog
}) {
    const [positionOptions, setPositionOptions] = useState([]);
    const [cardStagePosition, setCardStagePosition] = useState({
        column_id: "",
        sort_order: 0
    });

    const dispatch = useDispatch();

    const currentSprint = currentBoard?.sprints?.find((sprint) => Number(sprint.id) === Number(cardData.sprint_id));
    const currentColumn = currentBoard?.columns?.find((column) => Number(column.id) === Number(cardData.column_id));

    /**
     * Returns different data based on backlog/sprint/column conditions.
     *
     * @param {*} backlogWithSprint      Data to return when the board is in backlog view AND the card belongs to a sprint.
     * @param {*} backlogWithoutSprint   Data to return when the board is in backlog view BUT the card does NOT belong to any sprint.
     * @param {*} defaultVal             Data to return when NOT in backlog mode (normal kanban column case).
     */
    const getConditionalData = (backlogWithSprint, backlogWithoutSprint, defaultVal) => {
        if (!isBacklog) {
            return defaultVal;
        } else if (currentSprint) {
            return backlogWithSprint;
        } else {
            return backlogWithoutSprint;
        }
    };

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

    const stageOptions = getConditionalData(
        [
            {
                value: 'backlog',
                label: 'Backlog'
            },
            ...currentBoard?.sprints?.map((column) => ({
                value: column.id,
                label: column.title,
            }))
        ],
        [
            {
                value: 'backlog',
                label: 'Backlog'
            },
            ...currentBoard?.sprints?.map((column) => ({
                value: column.id,
                label: column.title,
            }))
        ],
        currentBoard?.columns?.map((column) => ({
            value: column.id,
            label: column.title,
        }))
    )

    const defaultValue = getConditionalData(
        {
            value: currentSprint?.id,
            label: currentSprint?.title
        },
        {
            value: 'backlog',
            label: 'Backlog'
        },
        {
            value: currentColumn?.id,
            label: currentColumn?.title
        }
    )

    const placeholderText = getConditionalData(
        sprintf(
            __('%s', 'zenboards'),
            capitalizeFirstLetter(currentSprint?.title)
        ),
        __("Move card to backlog", "zenboards"),
        sprintf(
            __('%s', 'zenboards'),
            capitalizeFirstLetter(currentColumn?.title)
        )
    )

    return (
        <>
            <Select
                options={stageOptions}
                placeholder={
                    <>
                        {placeholderText}
                        <Icon as={RiArrowDownSLine} size="sm" />
                    </>
                }
                classNamePrefix="zenboards-select"
                className="zenboards-select zenboards-select--clear zenboards-select--move-card"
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
                        card_id: cardData.id,
                        board_id: Number(cardData.board_id),
                        ...(isBacklog ? { sprint_id: option.value } : { column_id: option.value })
                    }))
                }}
                defaultValue={defaultValue}
            />
        </>
    );
};
