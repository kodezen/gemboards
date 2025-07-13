import React, { useEffect, useMemo, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Text } from '@chakra-ui/react';
import { CrossIcon } from '../../../../../../../assets/StaticIcons';
import { move, useFormikContext } from 'formik';
import Select from 'react-select';
import { CustomOption, CustomSingleValue, PriorityPlaceholder } from '@ZComponents/ZenSelect';
import { current_user_id } from '@ZUtils/helper';

const MoveCardDropdown = ({
    currentBoard = {},
    setIsOpen,
    allBoards = [],
    cardData = {},
}) => {
    const { handleSubmit, setFieldValue, values, resetForm, isSubmitting } = useFormikContext();
    const [positionOptions, setPositionOptions] = useState([]);
    const [isChanged, setIsChanged] = useState(false);

    const boardsOptions = allBoards.map((board) => ({
        value: board.board_id,
        label: board.board_title,
    }));

    const stageOptions = currentBoard?.columns?.map((column) => ({
        value: column.id,
        label: column.title,
    }));

    const currentColumn = currentBoard?.columns?.find((column) => column.id === cardData.column_id);

    useEffect(() => {
        const boardId = Number(values?.move_task?.board_id);
        const currentBoardId = Number(currentBoard?.board_id);
        const columnId = Number(values?.move_task?.column_id);
        const currentColumnId = Number(currentColumn?.id);
        const position = Number(values?.move_task?.position);
        const cardSortOrder = Number(cardData.sort_order);
        const initialColumnId = Number(values?.move_task?.initial_column_id);

        if (boardId === currentBoardId && columnId === currentColumnId && position === cardSortOrder) {
            setIsChanged(false);
        } else {
            setIsChanged(true);
        }

        if (
            values?.move_task?.current_column_id &&
            values?.move_task?.current_card_id &&
            values?.move_task?.column_id
        ) {
            const newColumn = currentBoard?.columns?.find(col => Number(col.id) === columnId);
            const newIndex = newColumn?.cards?.length ?? 0;

            let options = [];
            for (let i = 1; i <= newIndex + 1; i++) {
                options.push({ value: i, label: i });
            }

            setPositionOptions(options);
        } else if (initialColumnId === currentColumnId) {
            const currentColumnPositionOptions = currentColumn?.cards?.map((_, index) => ({
                value: index + 1,
                label: index + 1,
            })) ?? [];

            setPositionOptions(currentColumnPositionOptions);
        }
    }, [values, currentBoard, currentColumn, cardData.sort_order]);

    const isAssignedMe = cardData?.assignee?.find(item => item.id === current_user_id);

    return (
        <Flex
            width="380px"
            position="absolute"
            bottom={isAssignedMe ? "-55%" : "-64%"}
            right="-60px"
            borderWidth="1px"
            flexDirection="column"
            gap="12px"
            padding="16px"
            bg="white"
            borderRadius="8px"
            boxShadow="0px 1px 2px rgba(0, 0, 0, 0.1), 0px 1px 1px rgba(0, 0, 0, 0.06)"
        >
            <Flex width="100%" justifyContent="space-between" alignItems="center">
                <Text fontSize="1rem" fontWeight="600">
                    {__("Move Task", "zenboards")}
                </Text>
                <Button variant="ghost" size="sm" onClick={() => { setIsOpen(false); resetForm(); }}>
                    <CrossIcon />
                </Button>
            </Flex>

            {/* <Select
                name='move_task.board_id'
                options={boardsOptions}
                placeholder={__('Select a board', 'zenboards')}
                className="zenboards-select"
                classNamePrefix="zenboards-select"
                components={{
                    Option: CustomOption,
                    SingleValue: CustomSingleValue,
                    Placeholder: PriorityPlaceholder
                }}
                defaultValue={{
                    value: currentBoard?.board_id,
                    label: currentBoard?.board_title,
                }}
                onChange={(e) => {
                    setFieldValue('move_task.board_id', e?.value);
                }}
            /> */}


            <Flex gap="8px" width="100%">
                <Flex flexDirection="column" width="70%" gap="4px">
                    <Text fontSize="14px" fontWeight="600" color="gray.700">
                        {__("Stage", "zenboards")}
                    </Text>
                    <Select
                        name='move_task.column_id'
                        options={stageOptions}
                        placeholder={__('Select stage', 'zenboards')}
                        className="zenboards-select zenboards-select--width-full"
                        classNamePrefix="zenboards-select"
                        components={{
                            Option: CustomOption,
                            SingleValue: CustomSingleValue,
                            Placeholder: PriorityPlaceholder
                        }}
                        onChange={(e) => {
                            if (!values?.move_task?.board_id) setFieldValue('move_task.board_id', currentBoard?.board_id);
                            setFieldValue('move_task.current_card_id', cardData?.id);
                            setFieldValue('move_task.current_column_id', currentColumn?.id);
                            setFieldValue('move_task.column_id', e?.value);
                        }}
                        defaultValue={{
                            value: currentColumn?.id,
                            label: currentColumn?.title,
                        }}
                    />
                </Flex>
                <Flex flexDirection="column" width="30%" gap="4px">
                    <Text fontSize="14px" fontWeight="600" color="gray.700">
                        {__("Position", "zenboards")}
                    </Text>
                    <Select
                        name='move_task.position'
                        options={positionOptions}
                        placeholder={__('Select Position', 'zenboards')}
                        className="zenboards-select zenboards-select--width-full"
                        classNamePrefix="zenboards-select"
                        components={{
                            Option: CustomOption,
                            SingleValue: CustomSingleValue,
                            Placeholder: PriorityPlaceholder
                        }}
                        onChange={(e) => {
                            if (!values?.move_task?.board_id) setFieldValue('move_task.board_id', currentBoard?.board_id);
                            setFieldValue('move_task.position', e?.value);
                            setFieldValue('move_task.current_card_id', cardData?.id);
                            setFieldValue('move_task.current_column_id', currentColumn?.id);
                        }}
                        onMenuOpen={() => {
                            setFieldValue('move_task.initial_column_id', currentColumn?.id);
                        }}
                        defaultValue={
                            currentColumn?.cards
                                ? {
                                    value: currentColumn.cards.findIndex((c) => c.id === cardData.id) + 1,
                                    label: currentColumn.cards.findIndex((c) => c.id === cardData.id) + 1,
                                }
                                : null
                        }
                    />
                </Flex>
            </Flex>

            <Flex gap="8px" width="100%" justifyContent="flex-end">
                <Button size="xs" variant="subtle" onClick={() => setIsOpen(false)}>
                    {__("Cancel", "zenboards")}
                </Button>
                <Button size="xs" variant="solid" bg="var(--zenboards-primary-color)" color="#fff" onClick={handleSubmit} disabled={!isChanged}>
                    {__("Move", "zenboards")}
                </Button>
            </Flex>
        </Flex>
    );
};

export default MoveCardDropdown;