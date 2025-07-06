import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Text } from '@chakra-ui/react';
import { CrossIcon } from '../../../../../../../assets/StaticIcons';
import Dropdown from '@ZComponents/Dropdown';
import { useFormikContext } from 'formik';
import Select from 'react-select';
import { CustomOption, CustomSingleValue, PriorityPlaceholder } from '@ZComponents/ZenSelect';

const MoveCardDropdown = ({
    currentBoard = {},
    setIsOpen,
    allBoards = [],
    cardData = {},
}) => {
    const { handleSubmit, setFieldValue, values } = useFormikContext();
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

    const positionOptions = currentColumn?.cards?.map((card, index) => ({
        value: card.sort_order,
        label: card.sort_order,
    }));

    useEffect(() => {
        if (
            values?.move_task?.board_id === String(currentBoard?.board_id) &&
            values?.move_task?.column_id === String(currentColumn?.id) &&
            values?.move_task?.position === String(cardData.sort_order)
        ) setIsChanged(false);
        else setIsChanged(true);
    }, [values])

    return (
        <Flex
            width="380px"
            position="absolute"
            bottom="-76%"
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
                <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                    <CrossIcon />
                </Button>
            </Flex>

            {/* <Dropdown
                name='move_task.board_id'
                width='100%'
                placeholder={__("Select a board", "zenboards")}
                _defaultValue={String(currentBoard?.board_id)}
                isMulti={false}
                label={__("Board", "zenboards")}
                options={boardsOptions}
            /> */}

            <Select
                options={boardsOptions}
                placeholder={__('Priority', 'zencommunity')}
                className="zenboards-select"
                classNamePrefix="zenboards-select"
                menuIsOpen={true}
                components={{
                    Option: CustomOption,
                    SingleValue: CustomSingleValue,
                    Placeholder: PriorityPlaceholder
                }}
            // onChange={option => )}
            />


            <Flex gap="8px" width="100%">
                <Dropdown
                    name='move_task.column_id'
                    width='70%'
                    placeholder={__("Select stage", "zenboards")}
                    _defaultValue={String(currentColumn?.id)}
                    isMulti={false}
                    label={__("Stage", "zenboards")}
                    options={stageOptions}
                    onChange={() => {
                        if (!values?.move_task?.board_id) setFieldValue('move_task.board_id', currentBoard?.board_id);
                    }}
                />
                <Dropdown
                    name='move_task.position'
                    width='30%'
                    placeholder={__("Select Position", "zenboards")}
                    _defaultValue={String(cardData?.sort_order)}
                    isMulti={false}
                    label={__("Position", "zenboards")}
                    options={positionOptions}
                    onChange={() => {
                        if (!values?.move_task?.board_id) setFieldValue('move_task.board_id', currentBoard?.board_id);
                        setFieldValue('move_task.card_id', cardData?.id);
                        setFieldValue('move_task.current_column_id', currentColumn?.id);
                    }}
                />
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