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
        const tempId = `temp-${Date.now()}`;
        const tempComment = {
            id: tempId,
            content: inputValue,
            date_time: __('Sending...', 'gemboards'),
            author: __('You', 'gemboards'),
            avatar: '',
        };

        setValues({
            ...values,
            comments: [tempComment, ...(values?.comments || [])],
        });

        setInputValue("");

        dispatch(addTaskComment({
            task_id: values.task_id,
            comment: inputValue,
            column_id: values?.column_id,
            board_id: values?.board_id
        })).then((action) => {
            const res = action?.payload?.res;
            if (res) {
                setValues(prev => ({
                    ...prev,
                    comments: prev.comments.map(c => c.id === tempId ? {
                        id: res.id,
                        content: res.content,
                        date_time: res.date,
                        author: res.name,
                        avatar: res.avatar,
                    } : c)
                }));
            } else {
                setValues(prev => ({
                    ...prev,
                    comments: prev.comments.filter(c => c.id !== tempId)
                }));
            }
        }).catch(() => {
            setValues(prev => ({
                ...prev,
                comments: prev.comments.filter(c => c.id !== tempId)
            }));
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
