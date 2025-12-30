import React from 'react';
import { createColumn } from '@GemBoardsRedux/slices/BoardSlice/columns/columns';
import { __ } from "@wordpress/i18n";
import { Formik } from 'formik';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import AddColumnListFormInner from './AddColumnListFormInner';

const AddColumnListForm = ({ columns, setOpenColumnInput }) => {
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
                sort_order: columns.length + 1
            }}
            onSubmit={onSubmitHandler}
        >
            <AddColumnListFormInner columns={columns} setOpenColumnInput={setOpenColumnInput} />
        </Formik>
    );
};

export default AddColumnListForm;
