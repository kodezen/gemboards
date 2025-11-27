import React, { useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';
import {
    AvatarFallback,
    AvatarImage,
    AvatarRoot,
    Box,
    Button,
    Flex,
    Text,
} from '@chakra-ui/react';
import { useFormikContext } from 'formik';
import { useDispatch } from 'react-redux';
import { addTaskComment, deleteTaskComment, updateTaskComment } from '@ZBRedux/slices/BoardSlice/comments/comments';
import ResizeAbleTextArea from '@ZBComponents/ResizeAbleTextArea';
import { LuSendHorizontal } from 'react-icons/lu';
import Pro1 from '@ZBComponents/ZBProTags/Pro1';
import { is_pro } from '@ZBUtils/helper';

const CommentsAndActivity = ({ cardData, resizeCard }) => {
    const [editComment, setEditComment] = useState({
        id: null,
        content: ''
    });

    const [inputValue, setInputValue] = useState("");
    const [show, setShow] = useState("activity");

    const { values, setSubmitting } = useFormikContext();
    const dispatch = useDispatch();

    const handleSubmitComment = async () => {
        if (!inputValue.trim()) return;
        dispatch(addTaskComment({
            task_id: values.task_id,
            comment: inputValue,
            column_id: values?.column_id,
            board_id: values?.board_id
        })).then(() => {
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

    return (
        <>
            <Text fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)" bg="#fff" p="16px 24px">
                {__('Comments and activity', 'zenboards')}
            </Text>

            <Flex gap="8px" mb="16px" p={resizeCard === "full" ? "0 8px" : "0 12px"}>
                <Button
                    onClick={() => setShow("activity")}
                    bg="transparent"
                    color={show === "activity" ? "var(--zenboards-primary-color)" : "var(--zenboards-font-color)"}
                    borderBottom={show === "activity" ? "1px solid var(--zenboards-primary-color)" : "1px solid transparent"}
                >
                    {__("Activity", "zenboards")}
                </Button>
                <Button
                    onClick={() => setShow("comments")}
                    bg="transparent"
                    color={show === "comments" ? "var(--zenboards-primary-color)" : "var(--zenboards-font-color)"}
                    borderBottom={show === "comments" ? "1px solid var(--zenboards-primary-color)" : "1px solid transparent"}
                >
                    {__("Comments", "zenboards")}
                </Button>
            </Flex>

            {show === "activity" ? (
                <>
                    <Text fontSize="14px" fontWeight="600" mb="12px" padding={resizeCard === "full" ? "0 16px" : "0 24px"}>
                        {__(`Activity history`, "zenboards")}
                    </Text>

                    <Flex flexDirection="column" gap="12px"
                        css={{
                            '&::-webkit-scrollbar': {
                                width: '8px',
                            },
                            '&::-webkit-scrollbar-track': {
                                width: '6px',
                            },
                            '&::-webkit-scrollbar-thumb': {
                                background: "#CBD1D7",
                                borderRadius: '9999px',
                            },
                        }}
                        overflowY={resizeCard === "full" ? "auto" : null}
                        maxH="calc(100vh - 202px)"
                    >
                        {is_pro ? (
                            <Box p={resizeCard === "full" ? "0 16px" : "0 24px"}>
                                {Boolean(cardData?.activity) && cardData?.activity.map((item) => (
                                    <Flex gap="8px" width="100%" alignItems="center" key={item.id}>
                                        <AvatarRoot size="xs">
                                            <AvatarFallback name={item.name || item.author} />
                                            <AvatarImage src={item?.avatar} />
                                        </AvatarRoot>

                                        <Flex
                                            direction="column"
                                            p="6px 12px 6px 0"
                                            borderRadius="4px"
                                            width="calc(100% - 39px)"
                                        >
                                            <Text
                                                dangerouslySetInnerHTML={{
                                                    __html: sprintf(
                                                        //translate : %s content
                                                        __('%s', "zenboards"),
                                                        item.content
                                                    )
                                                }}
                                                fontSize="14px"
                                                fontWeight="400"
                                                color="var(--zenboards-font-black)"
                                                wordBreak="break-all"
                                            />
                                            <Text
                                                fontSize="14px"
                                                fontWeight="400"
                                                color="var(--zenboards-font-color)"
                                                wordBreak="break-all"
                                            >
                                                {item?.date_time}
                                            </Text>
                                        </Flex>
                                    </Flex>
                                ))}
                            </Box>
                        ) : (
                            <Pro1 opacity={1}>
                                <Box p={resizeCard === "full" ? "0 16px" : "0 24px"}>
                                    {(cardData?.activity ?? []).slice(0, 3).map((item, index) => {
                                        const opacityLevels = [1, 0.6, 0.3];
                                        return (
                                            <Flex gap="8px" width="100%" alignItems="center" key={item.id} opacity={opacityLevels[index]}>
                                                <AvatarRoot size="xs">
                                                    <AvatarFallback name={item.name || item.author} />
                                                    <AvatarImage src={item?.avatar} />
                                                </AvatarRoot>

                                                <Flex
                                                    direction="column"
                                                    p="6px 12px 6px 0"
                                                    borderRadius="4px"
                                                    width="calc(100% - 39px)"
                                                >
                                                    <Text
                                                        dangerouslySetInnerHTML={{
                                                            __html: sprintf(
                                                                //translate : %s content
                                                                __('%s', "zenboards"),
                                                                item.content
                                                            )
                                                        }}
                                                        fontSize="14px"
                                                        fontWeight="400"
                                                        color="var(--zenboards-font-black)"
                                                        wordBreak="break-all"
                                                    />
                                                    <Text
                                                        fontSize="14px"
                                                        fontWeight="400"
                                                        color="var(--zenboards-font-color)"
                                                        wordBreak="break-all"
                                                    >
                                                        {item?.date_time}
                                                    </Text>
                                                </Flex>
                                            </Flex>
                                        )
                                    })}
                                </Box>
                            </Pro1>
                        )}
                    </Flex>
                </>
            ) : (
                <Box p={resizeCard === "full" ? "0 16px" : "0 24px"}>
                    <Text fontSize="14px" fontWeight="600" mb="12px">
                        {__(`Comments (${cardData?.comments?.length})`, "zenboards")}
                    </Text>

                    <Flex flexDirection="column" gap="12px"
                        css={{
                            '&::-webkit-scrollbar': {
                                width: '8px',
                            },
                            '&::-webkit-scrollbar-track': {
                                width: '6px',
                            },
                            '&::-webkit-scrollbar-thumb': {
                                background: "#CBD1D7",
                                borderRadius: '9999px',
                            },
                        }}
                        overflowY="auto"
                        maxH="calc(100vh - 220px)"
                    >
                        {Boolean(cardData?.comments) && cardData?.comments.map((item) => {
                            const isEditingThisItem = editComment?.id === item.id;

                            return (
                                <Flex gap="8px" width="100%" alignItems="center" key={item.id}>
                                    <AvatarRoot size="xs">
                                        <AvatarFallback name={item.name || item.author} />
                                        <AvatarImage src={item?.avatar} />
                                    </AvatarRoot>

                                    <Flex flexDirection="column" gap="4px" w={'calc(100% - 39px)'}>
                                        {isEditingThisItem ? (
                                            <Flex alignItems="flex-start" justifyContent="space-between" gap="8px">
                                                <ResizeAbleTextArea
                                                    placeholder={__('Write a comment...', 'zenboards')}
                                                    size="xs"
                                                    autoFocus
                                                    maxHeight="200px"
                                                    style={{ caretColor: 'var(--zenboards-primary-color)', outlineColor: 'transparent' }}
                                                    value={editComment.content}
                                                    onBlur={() => {
                                                        dispatch(updateTaskComment({
                                                            comment: editComment.content,
                                                            comment_id: editComment.id,
                                                            task_id: values.task_id,
                                                            column_id: values?.column_id,
                                                            board_id: values?.board_id
                                                        })).then(() => {
                                                            handleCancel()
                                                        })
                                                    }}
                                                    onChange={(e) => setEditComment({
                                                        id: item.id,
                                                        content: e.target.value
                                                    })}
                                                />

                                                <Button
                                                    bg={'transparent'}
                                                    border={'none'}
                                                    fontSize="0.75rem"
                                                    fontWeight="600"
                                                    color="#161A1D"
                                                    cursor={"pointer"}
                                                    padding={'4px'}
                                                    height={'20px'}
                                                    onClick={handleCancel}
                                                >
                                                    {__("Cancel", "zenboards")}
                                                </Button>
                                            </Flex>
                                        ) : (
                                            <Flex alignItems="flex-start" justifyContent="space-between" gap="8px" bg="var(--zenboards-secondary-color)" p="6px 12px" borderRadius="4px">
                                                <Text fontSize="14px" fontWeight="400" color="#161A1D" width="90%">
                                                    {__(item.content, "zenboards")}
                                                </Text>

                                                <Flex gap="8px" alignItems="center">
                                                    <Button
                                                        bg="transparent"
                                                        border="none"
                                                        fontSize="0.75rem"
                                                        fontWeight="600"
                                                        color="#161A1D"
                                                        cursor="pointer"
                                                        padding="4px"
                                                        height="20px"
                                                        onClick={() => {
                                                            if (editComment?.id === item.id) {
                                                                dispatch(updateTaskComment({
                                                                    comment: editComment.content,
                                                                    comment_id: editComment.id,
                                                                    task_id: values.task_id,
                                                                    column_id: values?.column_id,
                                                                    board_id: values?.board_id
                                                                }));
                                                                handleCancel();
                                                            } else {
                                                                setEditComment({
                                                                    id: item.id,
                                                                    content: item.content,
                                                                });
                                                            }
                                                        }}
                                                    >
                                                        {editComment?.id === item.id ? __("Update", "zenboards") : __("Edit", "zenboards")}
                                                    </Button>

                                                    <Button
                                                        bg="transparent"
                                                        border="none"
                                                        fontSize="0.75rem"
                                                        fontWeight="600"
                                                        color="#161A1D"
                                                        cursor="pointer"
                                                        padding="4px"
                                                        height="20px"
                                                        onClick={() => {
                                                            dispatch(deleteTaskComment({
                                                                comment_id: item.id,
                                                                task_id: values?.task_id,
                                                                column_id: values?.column_id,
                                                                board_id: values?.board_id
                                                            }));
                                                        }}
                                                    >
                                                        {__("Delete", "zenboards")}
                                                    </Button>
                                                </Flex>
                                            </Flex>
                                        )}
                                    </Flex>
                                </Flex>
                            );
                        })}

                        {shouldRenderInput && (
                            <Flex gap="8px" width="100%" alignItems="start" position="sticky" bottom="0" bg="#fff" pt="12px">
                                <Flex flexDirection="column" gap="8px" alignItems="flex-end" width="100%">
                                    <ResizeAbleTextArea
                                        placeholder={__('Write a comment...', 'zenboards')}
                                        size="xs"
                                        autoFocus
                                        maxHeight="200px"
                                        style={{ caretColor: 'var(--zenboards-primary-color)', outlineColor: 'transparent' }}
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                    />

                                    <Flex gap="8px" alignItems="center">
                                        <Button
                                            size="xs"
                                            variant="solid"
                                            bg="var(--zenboards-primary-color)"
                                            onClick={handleSubmitComment}
                                            disabled={!inputValue.trim()}
                                        >
                                            <LuSendHorizontal />
                                        </Button>
                                    </Flex>
                                </Flex>
                            </Flex>
                        )}
                    </Flex>
                </Box>
            )}
        </>
    );
};

export default CommentsAndActivity;
