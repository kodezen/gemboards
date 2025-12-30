import React from 'react';
import { __ } from '@wordpress/i18n';
import ReactModalFormik from '@GemBoardsComponents/Modal/ReactFormikModal';
import FormInner from './FormInner';
import { useDispatch } from 'react-redux';
import { completeSprint, createSprint, startSprint } from '@GemBoardsRedux/slices/BoardSlice/sprints/sprints';
import { showNotification } from '@GemBoardsRedux/slices/notificationSlice/notificationSlice';
import { getBoard } from '@GemBoardsRedux/slices/BoardSlice/BoardSlice';

const CreateSprint = ({
    isOpen = false,
    onClose,
    currentBoard,
    currentColumnId = null,
    isNew,
    setIsNew,
}) => {
    const dispatch = useDispatch();

    const currentSprint = currentBoard?.sprints.find(column => Number(column.id) === Number(currentColumnId));

    const getInitialValues = () => {
        if (currentSprint && !isNew) {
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
            title: `SCRUM Sprint ${!currentBoard?.sprints?.length ? 1 : currentBoard?.sprints?.length + 1}`,
            start_date: "",
            end_date: "",
            goal: "",
        }
    };

    const title = (currentSprint && !currentSprint?.is_active && !currentSprint?.is_completed && !isNew) ? __('Start Sprint', 'gemboards') :
        (currentSprint && currentSprint?.is_active && !currentSprint?.is_completed) ? __('Complete Sprint', 'gemboards') :
            __('Create Sprint', 'gemboards');

    const submitButtonLabel = (currentSprint && !currentSprint?.is_active && !currentSprint?.is_completed && !isNew) ? __('Start', 'gemboards') :
        (currentSprint && currentSprint?.is_active && !currentSprint?.is_completed) ? __('Complete', 'gemboards') :
            __('Create', 'gemboards');

    const currentBoardSprints = currentBoard?.sprints ?? [];
    const completeSprintOptions = [
        ...currentBoardSprints.map(sprint => ({ label: sprint.title, value: sprint.id })),
        { label: __('Backlog', 'gemboards'), value: 'backlog' },
        { label: __('New Sprint', 'gemboards'), value: 'new_sprint' },
    ];
    
    return (
        <ReactModalFormik
            onRequestClose={() => {
                setIsNew(false);
                onClose();
            }}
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
                            message: __('Sprint title is required', 'gemboards'),
                            isShow: true,
                            type: 'error'
                        }));
                        return;
                    };

                    if (!values?.start_date || !values?.end_date) {
                        dispatch(showNotification({
                            message: __('Start and end date is required', 'gemboards'),
                            isShow: true,
                            type: 'error'
                        }));
                        return;
                    };

                    if (values.move_cards) {
                        const params = {
                            move_cards: values.move_cards,
                            board_id: currentBoard?.id,
                            current_sprint_id: currentSprint?.id
                        }

                        if (values.move_cards === 'new_sprint') params.new_sprint_title = values.title;
                        if (!isNaN(values.move_cards)) {
                            params.sprint_id = values.move_cards;
                            params.move_cards = 'existence_sprint';
                        };

                        dispatch(completeSprint(params))
                            .finally(() => {
                                if (values.move_cards === 'new_sprint') dispatch(getBoard(currentBoard?.id));
                                onClose();
                                setSubmitting(false);
                            })
                        return;
                    }

                    if (values?.id && !values?.is_active && !values?.is_completed) {
                        if(!currentSprint?.cards?.length){
                            dispatch(showNotification({
                                message: __('Sprint must have at least one card', 'gemboards'),
                                isShow: true,
                                type: 'error'
                            }));
                            return;
                        }
                        dispatch(startSprint(values))
                        .then(()=> dispatch(getBoard(currentBoard?.id)))
                            .finally(() => {
                                onClose();
                                setSubmitting(false);
                            });
                        return;
                    }

                    dispatch(createSprint(values))
                        .finally(() => {
                            onClose();
                            setSubmitting(false);
                        });
                },
            }}
            suffix='set-sprint'
        >
            <FormInner completeSprintOptions={completeSprintOptions} isNew={isNew}/>
        </ReactModalFormik>
    );
};

export default CreateSprint;
