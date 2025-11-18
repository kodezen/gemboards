import React from 'react';
import { Box, Button, Flex, Input } from '@chakra-ui/react';
import ItemBackground from '@ZBComponents/ItemBackground/ItemBackground';
import { createColumn } from '@ZBRedux/slices/BoardSlice/columns/columns';
import { generateSlug } from '@ZBUtils/helper';
import { __ } from "@wordpress/i18n";
import { Formik } from 'formik';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';

const AddColumnListForm = ({ columns, setOpenColumnInput }) => {
    const dispatch = useDispatch();
    const { boardId } = useParams();
    const tabView = localStorage.getItem("zenboard-board-type-view");
    const isListTab = tabView === "List";

    const onSubmitHandler = (values, actions) => {
        dispatch(createColumn(values)).then(() => {
            actions.setSubmitting(false);
            actions.resetForm();
            setOpenColumnInput(false);
        })
    };

    return (
        <Formik
            enableReinitialize={true}
            initialValues={{
                id: `temp-${Date.now()}`,
                board_id: boardId,
                column_title: "",
                column_slug: "",
                column_color: "#388BFF",
                sort_order: columns.length + 1
            }}
            onSubmit={onSubmitHandler}
        >
            {({ setFieldValue, isSubmitting, handleSubmit }) => {
                return (
                    <Flex gap="6px" alignItems="center" mb="3" bg="transparent" border="1px solid var(--zenboards-border-color)" p="3" borderRadius="md" w={isListTab ? "50%" : "300px"}>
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
                            variant="plain"
                            size="xs"
                            bg="var(--zenboards-border-color)"
                            color="var(--zenboards-font-black)"
                            fontSize="12px"
                            fontWeight="500"
                            lineHeight="16px"
                            aria-label="Close"
                            padding="4px 8px"
                            boxShadow="0 0 0 1px #CBD1D7 inset;"
                            onClick={(e) => {
                                e.stopPropagation();
                                setOpenColumnInput(false);
                            }}
                        >
                            {__("Cancel", "zenboards")}
                        </Button>

                        <Button
                            variant="solid"
                            size="xs"
                            bg="var(--zenboards-primary-color)"
                            color="#FFF"
                            fontSize="12px"
                            fontWeight="500"
                            lineHeight="16px"
                            padding="4px 8px"
                            onClick={handleSubmit}
                            loading={isSubmitting}
                            disabled={isSubmitting}
                        >
                            {__("Save", "zenboards")}
                        </Button>
                    </Flex>
                )
            }}
        </Formik>
    );
};

export default AddColumnListForm;
