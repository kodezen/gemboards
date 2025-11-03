import React from 'react';
import { __ } from '@wordpress/i18n';
import ReactModalFormik from '@ZBComponents/Modal/ReactFormikModal';
import FormInner from './FormInner';

const CreateSprint = ({
    isOpen = false,
    onClose,
    currentBoard
}) => {
    return (
        <ReactModalFormik
            onRequestClose={onClose}
            isOpen={isOpen}
            title={__('Create Sprint', 'zenboards')}
            submitButtonLabel={__('Create', 'zenboards')}
            isEnabledFooter={true}
            isLargeAvailable={false}
            isEnabledResize={false}
            size='small'
            formik={{
                initialValues: {
                    project_id: currentBoard?.project_id,
                    title: "",
                    start_date: "",
                    end_date: "",
                    goal: ""
                },
                onSubmit: (values, { setSubmitting }) => {
                    console.log(values);
                    setSubmitting(false);
                },
            }}
        >
            <FormInner />
        </ReactModalFormik>
    );
};

export default CreateSprint;