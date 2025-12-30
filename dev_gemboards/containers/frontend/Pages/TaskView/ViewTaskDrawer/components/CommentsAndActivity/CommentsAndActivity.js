import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { useFormikContext } from 'formik';
import { useDispatch } from 'react-redux';
import { addTaskComment } from '@GemBoardsRedux/slices/BoardSlice/comments/comments';
import Full from './Full';
import MediumSidebar from './MediumSidebar';

const CommentsAndActivity = ({ cardData, resizeCard }) => {
    const [editComment, setEditComment] = useState({
        id: null,
        content: ''
    });

    const [inputValue, setInputValue] = useState("");
    const [show, setShow] = useState("activity");

    const { values, setSubmitting, setValues } = useFormikContext();
    const dispatch = useDispatch();

    const handleSubmitComment = async () => {
        if (!inputValue.trim()) return;
        dispatch(addTaskComment({
            task_id: values.task_id,
            comment: inputValue,
            column_id: values?.column_id,
            board_id: values?.board_id
        })).then((paylaod) => {
            if(paylaod?.res) {
                setValues({
                    ...values, 
                    comments: [
                        {
                            id: paylaod?.res?.id,
                            content: paylaod?.res?.content,
                            date_time: paylaod?.res?.date,
                            author: paylaod?.res?.name,
                            avatar: paylaod?.res?.avatar,
                        },
                        ...values.comments, 
                    ]}
                )
            }
            setInputValue("");
        });
    };

    const handleCancel = () => {
        setEditComment({
            id: null,
            content: ''
        });
        setSubmitting(false);
    };

    const shouldRenderInput = show === "comments";

    const props = {
        resizeCard,
        show, 
        setShow,
        shouldRenderInput,
        handleCancel,
        handleSubmitComment,
        editComment,
        setEditComment,
        inputValue,
        setInputValue,
    }

    return (
        <>
            {resizeCard === "full" ? (
                <Full props={props} />
            ) : (
                <MediumSidebar props={props} />
            )}
        </>
    );
};

export default CommentsAndActivity;
