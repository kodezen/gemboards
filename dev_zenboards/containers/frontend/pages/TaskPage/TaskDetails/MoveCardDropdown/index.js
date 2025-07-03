import React from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Text } from '@chakra-ui/react';
import { CrossIcon } from '../../../../../../../assets/StaticIcons';
import Dropdown from '@ZComponents/Dropdown';

const MoveCardDropdown = ({
    currentBoard = {},
    setIsOpen,
    allBoards = [],
    cardData = {},
}) => {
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
        value: card.id,
        label: index + 1,
    }));

    // const currentPosition = currentColumn?.cards?.findIndex((card) => card.id === cardData.id);

    return (
        <Flex
            width="380px"
            position="absolute"
            bottom="-236px"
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

            <Dropdown
                width='100%'
                placeholder={__("Select a board", "zenboards")}
                defaultValue={__(currentBoard?.board_title, "zenboards")}
                isMulti={false}
                label={__("Board", "zenboards")}
                options={boardsOptions}
            />

            <Flex gap="8px" width="100%">
                <Dropdown
                    width='70%'
                    placeholder={__("Select stage", "zenboards")}
                    defaultValue={__(currentColumn?.title, "zenboards")}
                    isMulti={false}
                    label={__("Stage", "zenboards")}
                    options={stageOptions}
                />
                <Dropdown
                    width='30%'
                    placeholder={__("Select Position", "zenboards")}
                    defaultValue={__(currentBoard?.board_title, "zenboards")}
                    isMulti={false}
                    label={__("Position", "zenboards")}
                    options={positionOptions}
                />
            </Flex>

            <Flex gap="8px" width="100%" justifyContent="flex-end">

            </Flex>
        </Flex>
    );
};

export default MoveCardDropdown;