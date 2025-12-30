import React, { useState, useEffect } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import Select from 'react-select';
import { CustomOption, CustomSingleValue, PriorityPlaceholder } from '@GemBoardsComponents/ZenSelect';
import { capitalizeFirstLetter } from '@GemBoardsUtils/helper';
import { moveCard } from '@GemBoardsRedux/slices/BoardSlice/cards/cards';
import { useDispatch } from 'react-redux';
import { Icon } from '@chakra-ui/react';
//icons
import { RiArrowDownSLine } from 'react-icons/ri';
import { useFormikContext } from 'formik';

export default function CardStage({
    currentBoard,
    cardData,
    isBacklog
}) {
    const [positionOptions, setPositionOptions] = useState([]);
    const [stageUpdateLoading, setStageUpdateLoading] = useState(false);
    const [cardStagePosition, setCardStagePosition] = useState({
        column_id: "",
        sort_order: 0
    });
    const {values, setValues} = useFormikContext();

    const dispatch = useDispatch();

    const currentSprint = currentBoard?.sprints?.find((sprint) => Number(sprint.id) === Number(cardData?.sprint_id));
    const currentColumn = currentBoard?.columns?.find((column) => Number(column.id) === Number(cardData?.column_id));
    const isSprintTab = localStorage.getItem('zenboard-board-type-view') === 'active_sprint';
    
    const isKanbanBoard = currentBoard?.board_type === 'kanban';
    const effectiveIsBacklog = isKanbanBoard ? false : isBacklog;

    const getConditionalData = (backlogWithSprint, backlogWithoutSprint, defaultVal) => {
        if (!effectiveIsBacklog) {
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
            ...(Boolean(currentBoard?.sprints?.length) ? currentBoard?.sprints?.map((column) => ({
                value: column.id,
                label: column.title,
            })) : [])
        ],
        [
            {
                value: 'backlog',
                label: 'Backlog'
            },
            ...(Boolean(currentBoard?.sprints?.length) ? currentBoard?.sprints?.map((column) => ({
                value: column.id,
                label: column.title,
            })) : [])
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
            __('%s', 'gemboards'),
            capitalizeFirstLetter(currentSprint?.title)
        ),
        __("Move card to backlog", "gemboards"),
        sprintf(
            __('%s', 'gemboards'),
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
                classNamePrefix="gemboards-select"
                className="gemboards-select gemboards-select--stage"
                components={{
                    Option: CustomOption,
                    SingleValue: CustomSingleValue,
                    Placeholder: PriorityPlaceholder
                }}
                isLoading={stageUpdateLoading}
                onChange={(option) => {
                    setStageUpdateLoading(true);
                    setCardStagePosition({
                        ...cardStagePosition,
                        column_id: option.value
                    })
                    dispatch(moveCard({
                        card_id: cardData.id,
                        board_id: Number(cardData.board_id),
                        ...(effectiveIsBacklog ? { sprint_id: option.value } : isSprintTab ? { sprint_id: currentSprint?.id, column_id: option.value } : { column_id: option.value })
                    })).then(({payload}) => {
                        if(payload?.res) {
                            setValues({...values, ...payload?.res})
                        }
                        
                        setStageUpdateLoading(false)
                    })
                }}
                defaultValue={defaultValue}
            />
        </>
    );
};
