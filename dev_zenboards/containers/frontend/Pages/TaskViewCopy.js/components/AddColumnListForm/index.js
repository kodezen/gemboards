import React from 'react';
import { Box, Button, Flex, Input } from '@chakra-ui/react';
import ItemBackground from '@ZBComponents/ItemBackground/ItemBackground';
import { createColumn } from '@ZBRedux/slices/BoardSlice/columns/columns';
import { generateSlug } from '@ZBUtils/helper';
import { __ } from "@wordpress/i18n";
import { Formik } from 'formik';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';

const AddColumnListForm = ({columns, setOpenColumnInput}) => {
    const dispatch = useDispatch();
    const { boardId } = useParams();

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
                // column_icon: "A",
                sort_order: columns.length + 1
            }}
            onSubmit={onSubmitHandler}
        >
            {({ values, setFieldValue, isSubmitting, handleSubmit}) => {
                return (
                    <Box bg="#F6F7F8" p="3" borderRadius="md" w="100%">
                        <Flex gap="2" alignItems="flex-start" mb="2">
                            <ItemBackground
                                onColorChange={(color) =>
                                    setFieldValue("column_color", color)
                                }
                                onIconChange={(icon) => setFieldValue("column_icon", icon)}
                            />

                            <Input
                                placeholder="Enter list name"
                                name="column_title"
                                bg="#FFF"
                                isRequired
                                mb="2"
                                color="black"
                                borderColor="gray.600"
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

                        <Flex gap="2" align="center">
                            <Button
                                variant="solid"
                                size="xs"
                                bg="var(--zenboards-primary-color)"
                                color="#FFF"
                                onClick={handleSubmit}
                                loading={isSubmitting}
                                disabled={isSubmitting}
                            >
                                {__("Add List", "zenboards")}
                            </Button>
                            <Button
                                variant="solid"
                                size="xs"
                                bg="var(--zenboards-text-color)"
                                color="#FFF"
                                aria-label="Close"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenColumnInput(false);
                                }}
                            >
                                {__("Cancel", "zenboards")}
                            </Button>
                        </Flex>
                    </Box>
                )
            }}
        </Formik>
    );
};

export default AddColumnListForm;
