import React from 'react';
import { __ } from '@wordpress/i18n';
import ReactModalFormik from '@ZBComponents/Modal/ReactFormikModal';
import FormInner from './FormInner';
import { useDispatch } from 'react-redux';
import { createSprint, startSprint } from '@ZBRedux/slices/BoardSlice/sprints/sprints';

const CreateSprint = ({
    isOpen = false,
    onClose,
    currentBoard,
    currentColumnId = null,
}) => {

    const dispatch = useDispatch();

    const currentSprint = currentBoard?.sprints.find(column => Number(column.id) === Number(currentColumnId));

    const getInitialValues = () => {
        if (currentSprint) {
            const { cards, ...restSprint } = currentSprint;
            return {
                ...restSprint,
                start_date: new Date(restSprint.start_date.replace(' ', 'T')),
                end_date: new Date(restSprint.end_date.replace(' ', 'T')),
            };
        }
        return {
            project_id: currentBoard?.project_id,
            board_id: currentBoard?.id,
            title: "",
            start_date: "",
            end_date: "",
            goal: "",
        }
    };

    const title = (currentSprint && !currentSprint?.is_active && !currentSprint?.is_completed) ? __('Start Sprint', 'zenboards') :
        (currentSprint && currentSprint?.is_active && !currentSprint?.is_completed) ? __('Complete Sprint', 'zenboards') :
            __('Create Sprint', 'zenboards');

    const submitButtonLabel = (currentSprint && !currentSprint?.is_active && !currentSprint?.is_completed) ? __('Start', 'zenboards') :
        (currentSprint && currentSprint?.is_active && !currentSprint?.is_completed) ? __('Complete', 'zenboards') :
            __('Create', 'zenboards');

    return (
        <ReactModalFormik
            onRequestClose={onClose}
            isOpen={isOpen}
            title={title}
            submitButtonLabel={submitButtonLabel}
            isEnabledFooter={true}
            isLargeAvailable={false}
            isEnabledResize={false}
            size='small'
            formik={{
                initialValues: getInitialValues(),
                onSubmit: (values, { setSubmitting }) => {
                    if (!values?.title) {
                        dispatch(showNotification({
                            message: __('Sprint title is required', 'zenboards'),
                            isShow: true,
                            type: 'error'
                        }));
                        return;
                    };

                    if (!values?.start_date || !values?.end_date) {
                        dispatch(showNotification({
                            message: __('Start and end date is required', 'zenboards'),
                            isShow: true,
                            type: 'error'
                        }));
                        return;
                    };

                    if (values?.id && !values?.is_active && !values?.is_completed) {
                        dispatch(startSprint(values))
                            .finally(() => {
                                onClose();
                                setSubmitting(false);
                            });
                        return;
                    }

                    // if (values?.id) {
                    //     dispatch(updateSprint(values))
                    //         .finally(() => {
                    //             onClose();
                    //             setSubmitting(false);
                    //         });
                    //     return;
                    // }

                    dispatch(createSprint(values))
                        .finally(() => {
                            onClose();
                            setSubmitting(false);
                        });
                },
            }}
        >
            <FormInner />
        </ReactModalFormik>
    );
};

export default CreateSprint;