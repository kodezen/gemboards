import React from 'react';
import { useFormikContext } from 'formik';
import { Box, Button, Flex, Input } from '@chakra-ui/react';
import ItemBackground from '@ZBComponents/ItemBackground/ItemBackground';
import { generateSlug } from '@ZBUtils/helper';
import { __ } from "@wordpress/i18n";
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { IoCloseSharp } from 'react-icons/io5';
import { cancelSm, commonInput, saveSm } from '../../../../../../../assets/scss/chakra';

const AddColumnListFormInner = ({ columns, setOpenColumnInput }) => {
    const { boardId } = useParams();
    const { setFieldValue, isSubmitting, handleSubmit } = useFormikContext();
    const { data: kanbanBoards, scrumBoards } = useSelector((state) => state.boards);
    const currentBoard = [...kanbanBoards, ...scrumBoards].find(
        (item) => Number(item?.id) === Number(boardId)
    );
    const isScrumBoard = currentBoard?.board_type === 'scrum';
    const tabView = isScrumBoard
        ? (localStorage.getItem("zb-board-scrum") || "ActiveSprint")
        : (localStorage.getItem("zb-board-kanaban") || "List");

    const isListTab = tabView === "List";

    return (
        <>
            {isListTab ? (
                <Flex gap="6px" alignItems="center" mb="3" bg="transparent" border="1px solid var(--zenboards-border-color)" p="3" borderRadius="4px">
                    <Box
                        border='1px solid var(--zenboards-border-color)'
                        borderRadius="4px"
                        padding="0 5px 5px 5px"
                    >
                        <ItemBackground
                            onColorChange={(color) =>
                                setFieldValue("column_color", color)
                            }
                            showIcons={false}
                        />
                    </Box>

                    <Input
                        placeholder={__("Enter stage name", "zenboards")}
                        name="column_title"
                        isRequired
                        height="32px"
                        padding={2}
                        width="400px"
                        {...commonInput}
                        onChange={(e) => {
                            setFieldValue('column_title', e.target.value);
                            setFieldValue('column_slug', generateSlug(e.target.value));
                        }}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                handleSubmit();
                            }
                        }}
                    />

                    <Button
                        {...cancelSm}
                        onClick={(e) => {
                            e.stopPropagation();
                            setOpenColumnInput(false);
                        }}
                    >
                        {__("Cancel", "zenboards")}
                    </Button>

                    <Button
                        {...saveSm}
                        onClick={handleSubmit}
                        loading={isSubmitting}
                        disabled={isSubmitting}
                    >
                        {__("Save", "zenboards")}
                    </Button>
                </Flex>
            ) : (
                <Flex gap="8px" direction="column" bg="transparent" border="1px solid var(--zenboards-border-color)" p="3" borderRadius="4px">
                    <Flex gap="6px" alignItems="center">
                        <Box
                            border='1px solid var(--zenboards-border-color)'
                            borderRadius="4px"
                            padding="0 5px 5px 5px"
                        >
                            <ItemBackground
                                onColorChange={(color) =>
                                    setFieldValue("column_color", color)
                                }
                                showIcons={false}
                            />
                        </Box>

                        <Input
                            placeholder={__("Enter stage name", "zenboards")}
                            name="column_title"
                            isRequired
                            height="32px"
                            padding={2}
                            width="300px"
                            {...commonInput}
                            onChange={(e) => {
                                setFieldValue('column_title', e.target.value);
                                setFieldValue('column_slug', generateSlug(e.target.value));
                            }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleSubmit();
                                }
                            }}
                        />
                    </Flex>

                    <Flex gap="6px" alignItems="center">
                        <Button
                            {...saveSm}
                            onClick={handleSubmit}
                            loading={isSubmitting}
                            disabled={isSubmitting}
                        >
                            {__("Save", "zenboards")}
                        </Button>

                        <Button
                            {...cancelSm}
                            onClick={(e) => {
                                e.stopPropagation();
                                setOpenColumnInput(false);
                            }}
                            border="1px solid var(--zenboards-border-color)"
                            _hover={{ bg: "var(--zenboards-border-color)", border: "1px solid var(--zenboards-border-color)" }}
                        >
                            <IoCloseSharp />
                        </Button>
                    </Flex>
                </Flex>
            )}
        </>
    );
};

export default AddColumnListFormInner;
