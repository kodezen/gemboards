import React from 'react';
import { Box, Button, Flex } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { IoCloseSharp } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';

const ColumnCardTitle = ({ isEditingTitle, boardId, taskId, titleDraft, handleDone, isMenuOpen, isRowHovered, columnMenu, columnTile, setIsEditingTitle, kanbanTabGridView, setOpenCardId, }) => {
    const navigate = useNavigate();
    
    return (
        <Flex
            alignItems={!kanbanTabGridView && !isEditingTitle ? "center" : "flex-start"}
            justifyContent="space-between"
            direction={!kanbanTabGridView && isEditingTitle && "column"}
            onClick={() => {
                if (isEditingTitle) return;
                setOpenCardId(null);
                navigate(`/boards/${boardId}/?task_id=${taskId}&title=${(titleDraft || '').toLocaleLowerCase().replace(/\s+/g, '_')}`);
            }}
            padding={!kanbanTabGridView && "6px 12px"}
        >
            {columnTile}

            {isEditingTitle ? (
                <Flex alignItems="center" gap={1} m={!kanbanTabGridView && isEditingTitle ? "8px 0 0 0" : "0 0 0 8px"}>
                    <Button
                        size="xs"
                        bg="var(--gemboards-primary-color)"
                        color="#FFF"
                        lineHeight="16px"
                        fontSize="12px"
                        fontWeight="500"
                        height="auto"
                        padding="4px 8px"
                        onClick={handleDone}
                    >
                        {__('Update', 'gemboards')}
                    </Button>

                    <Button
                        size="xs"
                        color="var(--gemboards-font-black)"
                        bg="transparent"
                        lineHeight="16px"
                        fontSize="12px"
                        fontWeight="500"
                        height="auto"
                        padding="4px 8px"
                        onClick={() => setIsEditingTitle(false)}
                        border="1px solid var(--gemboards-border-color)"
                        _hover={{ bg: "var(--gemboards-border-color)", border: "1px solid var(--gemboards-border-color)" }}
                    >
                        <IoCloseSharp />
                    </Button>
                </Flex>
            ) : (
                <Box
                    opacity={isRowHovered || isMenuOpen ? 1 : 0}
                    transition="opacity 0.2s ease-in-out"
                    visibility={isRowHovered || isMenuOpen ? "visible" : "hidden"}
                >
                    {columnMenu}
                </Box>
            )}
        </Flex>
    );
};

export default ColumnCardTitle;
