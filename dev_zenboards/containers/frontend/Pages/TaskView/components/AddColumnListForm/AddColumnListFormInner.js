import React from 'react';
import { useFormikContext } from 'formik';
import { Button, Flex, Input } from '@chakra-ui/react';
import ItemBackground from '@ZBComponents/ItemBackground/ItemBackground';
import { generateSlug } from '@ZBUtils/helper';
import { __ } from "@wordpress/i18n";
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { IoCloseSharp } from 'react-icons/io5';
import { cancelSm, saveSm } from '../../../../../../../assets/scss/chakra';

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
                <Flex gap="6px" alignItems="center" mb="3" bg="transparent" border="1px solid var(--zenboards-border-color)" p="3" borderRadius="4px" width="50%">
                    <ItemBackground
                        onColorChange={(color) =>
                            setFieldValue("column_color", color)
                        }
                        showIcons={false}
                    />

                    <Input
                        placeholder="Enter list name"
                        name="column_title"
                        bg="#FFF"
                        isRequired
                        height="32px"
                        padding={2}
                        color="black"
                        borderColor="var(--zenboards-border-color)"
                        _placeholder={{ color: "gray.400" }}
                        _focus={{ borderColor: "blue.400" }}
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
                <Flex gap="8px" direction="column" bg="transparent" border="1px solid var(--zenboards-border-color)" p="3" borderRadius="4px" width="300px">
                    <Flex gap="6px" alignItems="center">
                        <ItemBackground
                            onColorChange={(color) =>
                                setFieldValue("column_color", color)
                            }
                            showIcons={false}
                        />

                        <Input
                            placeholder="Enter list name"
                            name="column_title"
                            bg="#FFF"
                            isRequired
                            height="32px"
                            padding={2}
                            color="black"
                            borderColor="var(--zenboards-border-color)"
                            _placeholder={{ color: "gray.400" }}
                            _focus={{ borderColor: "blue.400" }}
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
