import React from 'react';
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
import { deleteTaskComment, updateTaskComment } from '@GemBoardsRedux/slices/BoardSlice/comments/comments';
import ResizeAbleTextArea from '@GemBoardsComponents/ResizeAbleTextArea';
import { LuSendHorizontal } from 'react-icons/lu';
import Pro1 from '@GemBoardsComponents/GemBoardProTags/Pro1';
import { is_pro } from '@GemBoardsUtils/helper';
import { FiEdit } from 'react-icons/fi';
import { BsTrash } from 'react-icons/bs';
import Header from './Header';

const Full = ({ props }) => {
    const {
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
    } = props;
    const dispatch = useDispatch();
    const { values } = useFormikContext();

    return (
        <Flex direction="column" width="calc(35% - 0px)" height="calc(100vh - 79px)" bg="var(--gemboards-secondary-color)" className='gemboards-activity-&-comments'>
            <Header resizeCard={resizeCard} show={show} setShow={setShow} />

            {show === "activity" && (
                <Box
                    overflowY="auto"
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
                    pt="16px"
                    bg="var(--gemboards-secondary-color)"
                    height="calc(100vh - 176px)"
                >
                    {is_pro ? (
                        <Flex flexDirection="column" gap="12px">
                            <Box p="0 16px">
                                {Boolean(values?.activity) && values?.activity.map((item) => (
                                    <Flex gap="8px" width="100%" alignItems="flex-start" key={item.id}>
                                        <AvatarRoot size="xs">
                                            <AvatarFallback name={item.name || item.author} />
                                            <AvatarImage src={item?.avatar} />
                                        </AvatarRoot>

                                        <Flex
                                            direction="column"
                                            borderRadius="4px"
                                            width="calc(100% - 39px)"
                                        >
                                            <Text
                                                dangerouslySetInnerHTML={{
                                                    __html: sprintf(
                                                        //translate : %s content
                                                        __('%s', "gemboards"),
                                                        item.content
                                                    )
                                                }}
                                                fontSize="14px"
                                                fontWeight="400"
                                                color="var(--gemboards-font-black)"
                                                wordBreak="break-all"
                                            />
                                            <Text
                                                fontSize="14px"
                                                fontWeight="400"
                                                color="var(--gemboards-font-color)"
                                                wordBreak="break-all"
                                            >
                                                {item?.date_time}
                                            </Text>
                                        </Flex>
                                    </Flex>
                                ))}
                            </Box>
                        </Flex>
                    ) : (
                        <Pro1 />
                    )}
                </Box>
            )}

            {show === "comments" && (
                <Box
                    overflow="hidden"
                    pt="16px"
                    bg="var(--gemboards-secondary-color)"
                >
                    <Box bg="var(--gemboards-secondary-color)" p="0 16px" overflowY="auto"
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
                        height="calc(100vh - 317px)"
                    >
                        <Text fontSize="14px" fontWeight="600" mb="12px">
                            {__(`Comments (${values?.comments?.length})`, "gemboards")}
                        </Text>

                        <Flex flexDirection="column" gap="12px">
                            {Boolean(values?.comments) && values?.comments.map((item) => {
                                const isEditingThisItem = editComment?.id === item.id;

                                return (
                                    <Flex gap="16px" width="100%" alignItems="flex-start" key={item.id}>
                                        <AvatarRoot size="xs">
                                            <AvatarFallback name={item.name || item.author} />
                                            <AvatarImage src={item?.avatar} />
                                        </AvatarRoot>

                                        <Flex flexDirection="column" gap="4px" w='calc(100% - 39px)'>
                                            {isEditingThisItem ? (
                                                <Flex alignItems="flex-start" direction="column" gap="16px">
                                                    <ResizeAbleTextArea
                                                        placeholder={__('Write a comment...', 'gemboards')}
                                                        size="xs"
                                                        autoFocus
                                                        maxHeight="200px"
                                                        style={{ caretColor: 'var(--gemboards-primary-color)', outlineColor: 'transparent' }}
                                                        value={editComment.content}
                                                        onChange={(e) => setEditComment({
                                                            id: item.id,
                                                            content: e.target.value
                                                        })}
                                                    />

                                                    <Flex alignItems="flex-start" justifyContent="space-between" gap="8px">
                                                        <Button
                                                            bg="var(--gemboards-primary-color)"
                                                            border="1px solid var(--gemboards-primary-color)"
                                                            padding="6px 14px"
                                                            height="auto"
                                                            minWidth="auto"
                                                            color="#fff"
                                                            size="xs"
                                                            onClick={() => {
                                                                dispatch(updateTaskComment({
                                                                    comment: editComment.content,
                                                                    comment_id: editComment.id,
                                                                    task_id: values.task_id,
                                                                    column_id: values?.column_id,
                                                                    board_id: values?.board_id
                                                                }));
                                                                handleCancel();
                                                            }}
                                                        >
                                                            {__("Update", "gemboards")}
                                                        </Button>

                                                        <Button
                                                            bg="transparent"
                                                            border="1px solid var(--gemboards-border-color)"
                                                            padding="6px 14px"
                                                            height="auto"
                                                            minWidth="auto"
                                                            color="var(--gemboards-font-black)"
                                                            size="xs"
                                                            onClick={handleCancel}
                                                        >
                                                            {__("Cancel", "gemboards")}
                                                        </Button>
                                                    </Flex>
                                                </Flex>
                                            ) : (
                                                <Flex direction="column" alignItems="flex-start" gap="16px" bg="var(--gemboards-secondary-color)">
                                                    <Text fontSize="14px" fontWeight="400" color="#161A1D" width="90%">
                                                        {__(item.content, "gemboards")}
                                                    </Text>

                                                    <Flex gap="8px" alignItems="center">
                                                        <Button
                                                            bg="transparent"
                                                            border="none"
                                                            cursor="pointer"
                                                            padding="0px"
                                                            height="auto"
                                                            minWidth="auto"
                                                            color="var(--gemboards-font-black)"
                                                            onClick={() => {
                                                                setEditComment({
                                                                    id: item.id,
                                                                    content: item.content,
                                                                });
                                                            }}
                                                            size="xs"
                                                        >
                                                            <FiEdit />
                                                        </Button>

                                                        <Button
                                                            bg="transparent"
                                                            border="none"
                                                            cursor="pointer"
                                                            padding="0px"
                                                            height="auto"
                                                            minWidth="auto"
                                                            color="var(--gemboards-font-black)"
                                                            onClick={() => {
                                                                dispatch(deleteTaskComment({
                                                                    comment_id: item.id,
                                                                    task_id: values?.task_id,
                                                                    column_id: values?.column_id,
                                                                    board_id: values?.board_id
                                                                }));
                                                            }}
                                                            size="xs"
                                                        >
                                                            <BsTrash />
                                                        </Button>
                                                    </Flex>
                                                </Flex>
                                            )}
                                        </Flex>
                                    </Flex>
                                );
                            })}

                            {shouldRenderInput && (
                                <Flex
                                    flexDirection="column"
                                    gap="8px"
                                    alignItems="flex-end"
                                    width="calc(35% - 42px)"
                                    transition="border-color 0.2s ease"
                                    _focusWithin={{
                                        border: '1px solid var(--gemboards-primary-color)',
                                    }}
                                    padding="8px"
                                    borderRadius="6px"
                                    bg="#fff"
                                    position="fixed"
                                    bottom="24px"
                                >
                                    <ResizeAbleTextArea
                                        placeholder={__('Write a comment...', 'gemboards')}
                                        size="xs"
                                        autoFocus
                                        maxHeight="240px"
                                        style={{ caretColor: 'var(--gemboards-primary-color)', outlineColor: 'transparent', border: 'none' }}
                                        value={inputValue}
                                        onChange={(e) => setInputValue(e.target.value)}
                                    />

                                    <Flex gap="8px" alignItems="center">
                                        <Button
                                            size="xs"
                                            variant="solid"
                                            bg="var(--gemboards-primary-color)"
                                            onClick={handleSubmitComment}
                                            disabled={!inputValue.trim()}
                                        >
                                            <LuSendHorizontal />
                                        </Button>
                                    </Flex>
                                </Flex>
                            )}
                        </Flex>
                    </Box>
                </Box>
            )}
        </Flex>
    );
};

export default Full;
