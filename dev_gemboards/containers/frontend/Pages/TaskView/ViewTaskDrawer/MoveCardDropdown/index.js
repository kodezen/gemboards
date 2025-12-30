import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Text } from '@chakra-ui/react';
import Select from 'react-select';
import { CustomOption, CustomSingleValue, PriorityPlaceholder } from '@GemBoardsComponents/ZenSelect';
//icons
import { RiCloseLargeLine } from "react-icons/ri";
import { moveCard } from '@GemBoardsRedux/slices/BoardSlice/cards/cards';
import { useDispatch } from 'react-redux';

const MoveCardDropdown = ({
    currentBoard = {},
    setIsOpen,
    allBoards = [],
    cardData = {},
    isBacklog = false
}) => {
    const dispatch = useDispatch();

    const [positionOptions, setPositionOptions] = useState([]);

    // const boardsOptions = allBoards.map((board) => ({
    //     value: board.board_id,
    //     label: board.board_title,
    // }));


    const currentColumns = isBacklog ? currentBoard?.sprints : currentBoard?.columns;
    const stageOptions = currentColumns?.map((column) => ({
        value: column.id,
        label: column.title,
    }));

    const currentColumn = currentColumns?.find((column) => column.id === cardData.column_id);
        const [cardStagePosition, setCardStagePosition] = useState({
            column_id: "",
            sort_order: 0 
        });

    useEffect(() => {
        if (!cardStagePosition?.column_id || !currentBoard) return;

        const columnId = Number(cardStagePosition.column_id);
        const targetColumn = currentColumns?.find(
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


    return (
        <Flex
            onClick={(e) => e.stopPropagation()} 
            width="380px"
            position="absolute"
            top="12%"
            left="23%"
            borderWidth="1px"
            flexDirection="column"
            gap="12px"
            padding="16px"
            zIndex="9999"
            bg="#FFF"
            borderRadius="8px"
            boxShadow="var(--gemboards-box-shadow)"
        >
            <Flex width="100%" justifyContent="space-between" alignItems="center">
                <Text fontSize="1rem" fontWeight="600">
                    {__("Move Task", "gemboards")}
                </Text>
                <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                    <RiCloseLargeLine />
                </Button>
            </Flex>

            <Flex gap="8px" width="100%">
                <Flex flexDirection="column" width="100%" gap="4px">
                    <Text fontSize="14px" fontWeight="600" color="gray.700">
                        {__("Stage", "gemboards")}
                    </Text>
                    <Select
                        name='move_task.column_id'
                        options={stageOptions}
                        placeholder={__('Select stage', 'gemboards')}
                        className="gemboards-select gemboards-select--width-full"
                        classNamePrefix="gemboards-select"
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
                                column_id: isBacklog ? 0 : option.value,
                                sprint_id: isBacklog ? option.value : 0,
                                card_id: cardData.id,
                                board_id: parseInt(cardData.board_id),
                            }))
                        }}
                        defaultValue={{
                            value: currentColumn?.id,
                            label: currentColumn?.title,
                        }}
                    />
                </Flex>
                {/* <Flex flexDirection="column" width="30%" gap="4px">
                    <Text fontSize="14px" fontWeight="600" color="gray.700">
                        {__("Position", "gemboards")}
                    </Text>
                    <Select
                        name='move_task.position'
                        options={positionOptions}
                        placeholder={__('Select Position', 'gemboards')}
                        className="gemboards-select gemboards-select--width-full"
                        classNamePrefix="gemboards-select"
                        components={{
                            Option: CustomOption,
                            SingleValue: CustomSingleValue,
                            Placeholder: PriorityPlaceholder
                        }}
                        onChange={(option) => {
                            setCardStagePosition({
                                ...cardStagePosition,
                                sort_order: option.value
                            })
                        }}
                        // onMenuOpen={() => {
                        //     setFieldValue('move_task.initial_column_id', currentColumn?.id);
                        // }}
                        defaultValue={
                            currentColumn?.cards
                                ? {
                                    value: currentColumn.cards.findIndex((c) => c.id === cardData.id) + 1,
                                    label: currentColumn.cards.findIndex((c) => c.id === cardData.id) + 1,
                                }
                                : null
                        }
                    />
                </Flex> */}
            </Flex>
        </Flex>
    );
};

export default MoveCardDropdown;
