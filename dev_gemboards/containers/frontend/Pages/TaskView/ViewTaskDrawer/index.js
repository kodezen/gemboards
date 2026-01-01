import React, { useState, useEffect, useMemo } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Icon, Drawer, Portal, CloseButton, Editable, } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import axios from 'axios';
import AutoSave from '@GemBoardsComponents/Formik/AutoSave';
import { fetchCard, updateCard } from '@GemBoardsRedux/slices/BoardSlice/cards/cards';
import { ajax_url, gemboards_nonce, useQuery, } from '@GemBoardsUtils/helper';
import { RiArrowRightSLine, } from 'react-icons/ri';
import GemBoardsTooltip from '@GemBoardsComponents/GemBoardsTooltip';
import { FiExternalLink } from 'react-icons/fi';
import { commonBtn } from '../../../../../../assets/scss/chakra';
import { fullIcon, mediumIcon, sidebarIcon } from '../../../../../../assets/staticIcons';
import ZBMenu from '@GemBoardsComponents/Chakra/GemBoardMenu';
import Sidebar from './components/ViewTaskDetails/Sidebar';
import Medium from './components/ViewTaskDetails/Medium';
import Full from './components/ViewTaskDetails/Full';
import { AiOutlineClose } from 'react-icons/ai';
import { updateCardAttachment } from '@GemBoardsRedux/slices/BoardSlice/BoardSlice';
import ViewCardSkeleton from '@GemBoardsComponents/Skeletons/ViewCardSkeleton';
import { IoFlagSharp } from 'react-icons/io5';

const priorityOptions = [
    {
        value: 'high',
        label: __('High', 'gemboards'),
        color: '#C9372C',
        icon: IoFlagSharp,
    },
    {
        value: 'medium',
        label: __('Medium', 'gemboards'),
        color: '#E2B203',
        icon: IoFlagSharp,
    },
    {
        value: 'low',
        label: __('Low', 'gemboards'),
        color: '#454F59',
        icon: IoFlagSharp,
    },
];

const ViewTask = ({ isOpen, setIsOpen, card, isBacklog, disableAssigneeEdit = false, setColumns }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const projects = useSelector(state => state.projects.data);
    const menu = useSelector(state => state.menu.data);
    const { data: kanbanBoards, scrumBoards } = useSelector((state) => state.boards);
    const boards = [...kanbanBoards, ...scrumBoards];
    const currentBoard = boards.find((b) => Number(b.id) === Number(card?.board_id));
    const [isEditingDesc, setIsEditingDesc] = useState(false);
    const [isOpenChecklistPopover, setOpenChecklistPopover] = useState(false);
    const [resizeCard, setResizeCard] = useState("lg");
    const [loadingCard, setLoadingCard] = useState(false);
    const [cardData, setCardData] = useState(null);

    const onDrawerClose = () => {
        navigate(`/boards/${card?.board_id}`);
        setIsOpen(false)
        setLoadingCard(false)
        setCardData(null)
    };

    useEffect(() => {
        setLoadingCard(true)
        dispatch(fetchCard(card.id)).then(({ payload }) => {
            setLoadingCard(false)
            setCardData(payload.res)
        })
    }, [card.id])

    const uploadFile = async (file) => {
        try {
            const formData = new FormData();
            formData.append('action', `gemboards/upload_task_attachment`);
            formData.append('task_id', cardData.task_id);
            formData.append('file', file);
            formData.append('security', gemboards_nonce);

            const response = await axios.post(ajax_url, formData);

            if (response.data?.success && response.data?.data?.file_url) {
                const uploaded = response.data.data;
                dispatch(updateCardAttachment({
                    ...cardData,
                    labels: cardData?.labels?.length > 0 ? cardData.labels : "",
                    due_date: cardData?.due_date ? cardData.due_date : "",
                    assignees: cardData?.assignees.length > 0 ? cardData?.assignees.map(item => item.id).join(',') : [],
                    attachments: cardData?.attachments.length > 0 ? [...cardData.attachments, uploaded] : [uploaded],
                }));

                setCardData(prev => prev ? { ...prev, attachments: prev.attachments ? [...prev.attachments, uploaded] : [uploaded] } : { attachments: [uploaded] });

                return uploaded;
            }
        } catch (err) {
            console.error('Upload failed', err);
        }

        return null;
    };

    const onSubmitHandler = (values, actions) => {
        const { labels, due_date, activity, comments, assignees, priority, ...rest } = values;
        actions.setSubmitting(true)
        dispatch(updateCard({
            ...rest,
            labels: labels?.length > 0 ? labels : "",
            due_date: due_date ? due_date : "",
            assignees: assignees.map(item => item.id).join(','),
            priority: typeof priority === "string" ? priority : priority?.slug,
        })).then(() => {
            actions.setSubmitting(false)
        })
    };

    const handleResize = (e) => {
        const box = e.target;
        box.style.height = "auto";
        box.style.height = `${box.scrollHeight}px`;
    }

    const formatForEdit = (html) => {
        if (!html) return "";
        return html
            .replace(/<br\s*\/?>/gi, "\n")
            .replace(/<\/p>/gi, "\n")
            .replace(/<p[^>]*>/g, "")
            .replace(/<div[^>]*>/g, "")
            .replace(/<\/div>/gi, "\n");
    };

    const handleOpenNewTab = (e) => {
        e.preventDefault();
        const url = window.location.href;
        window.open(url, "_blank");
    };

    useEffect(() => {
        if (window.opener) {
            setResizeCard("full");
        }
    }, []);

    const initialData = (cardItem = null) => {
        if (cardData && !loadingCard) {
            return cardData;
        }

        if (!cardItem) return {};

        if (currentBoard?.board_type === 'scrum') {
            if (!Boolean(cardItem.sprint_id)) {
                const card = currentBoard?.backlog_cards.find(item => Number(item.id) === Number(cardItem.id));
                return card;
            } else {
                const sprint = currentBoard?.sprints.find(item => Number(item.id) === Number(cardItem.sprint_id));
                const card = sprint?.cards.find(item => Number(item.id) === Number(cardItem.id));
                return card;
            }
        } else {
            const currentItemColumn = currentBoard.columns.find(item => Number(item.id) === Number(cardItem?.column_id));
            const card = currentItemColumn.cards.find(item => Number(item.id) === Number(cardItem.id));
            return card;
        }
    }

    return (
        <>
            <Drawer.Root
                open={isOpen}
                onOpenChange={(details) => {
                    if (!details.open) {
                        onDrawerClose();
                    }
                }}
                size={resizeCard}
                onEscapeKeyDown={false}
            >
                <Portal>
                    <Drawer.Backdrop />
                    <Drawer.Positioner>
                        {loadingCard ? (
                            <Drawer.Content
                                minWidth={resizeCard === "lg" ? "560px" : resizeCard === "xl" ? "860px" : "100%"}
                                maxWidth={resizeCard === "lg" ? "560px" : resizeCard === "xl" ? "860px" : "100%"}
                            >
                                <Drawer.Body p="0">
                                    <ViewCardSkeleton />
                                </Drawer.Body>
                            </Drawer.Content>
                        ) : (
                            <Drawer.Content
                                className="gemboards-view-card"
                                minWidth={resizeCard === "lg" ? "560px" : resizeCard === "xl" ? "860px" : "100%"}
                                maxWidth={resizeCard === "lg" ? "560px" : resizeCard === "xl" ? "860px" : "100%"}
                            >
                                <Formik
                                    enableReinitialize
                                    initialValues={initialData(cardData)}
                                    onSubmit={onSubmitHandler}
                                >
                                    {({ values, setFieldValue, dirty }) => {
                                        const hasAssignees = values?.assignees && values?.assignees?.length > 0;

                                        const props = {
                                            currentBoard,
                                            cardData,
                                            isBacklog,
                                            isEditingDesc,
                                            isOpenChecklistPopover,
                                            setOpenChecklistPopover,
                                            priorityOptions,
                                            setIsEditingDesc,
                                            disableAssigneeEdit,
                                            formatForEdit,
                                            uploadFile,
                                            resizeCard,
                                            hasAssignees,
                                            handleResize,
                                            setColumns,
                                        };

                                        return (
                                            <>
                                                <AutoSave />

                                                <Drawer.Header padding="12px 24px" borderBottom="1px solid var(--gemboards-border-color)">
                                                    <Drawer.Title fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--gemboards-font-color)" padding="0 12px 8px 0">
                                                        {__("Project", "gemboards")} <Icon as={RiArrowRightSLine} boxSize="16px" margin="0 12px" /> {menu.find(item => Number(item.id) === Number(currentBoard.project_id))?.name}
                                                    </Drawer.Title>

                                                    <Flex gap={1} mr="36px">
                                                        <GemBoardsTooltip content={__("Open in new tab", "gemboards")} position="bottom" suffix="board-header">
                                                            <Button {...commonBtn} variant="plain" p="6px" size="xs" border="1px solid var(--gemboards-border-color)" _hover={{ bg: "var(--gemboards-secondary-color)" }} onClick={handleOpenNewTab}>
                                                                <FiExternalLink />
                                                            </Button>
                                                        </GemBoardsTooltip>

                                                        <ZBMenu
                                                            btnStyles={{ height: "auto", minWidth: "auto", padding: "6px", border: "1px solid var(--gemboards-border-color)", bg: "#FFF", }}
                                                            open={resizeCard === "lg" ? sidebarIcon : resizeCard === "xl" ? mediumIcon : fullIcon}
                                                            items={[
                                                                {
                                                                    label: __("Sidebar", "gemboards"),
                                                                    value: "sidebar",
                                                                    icon: sidebarIcon,
                                                                    onClick: () => setResizeCard("lg"),
                                                                },
                                                                {
                                                                    label: __("Medium Screen", "gemboards"),
                                                                    value: "medium",
                                                                    icon: mediumIcon,
                                                                    onClick: () => setResizeCard("xl"),
                                                                },
                                                                {
                                                                    label: __("Full Screen", "gemboards"),
                                                                    value: "full",
                                                                    icon: fullIcon,
                                                                    onClick: () => setResizeCard("full"),
                                                                },
                                                            ]}
                                                            positioning={{ gutter: 1 }}
                                                        />
                                                    </Flex>
                                                </Drawer.Header>

                                                {resizeCard !== "full" && (
                                                    <Editable.Root
                                                        fontSize="24px"
                                                        fontWeight="600"
                                                        color="var(--gemboards-font-black)"
                                                        p={6}
                                                        textAlign="start"
                                                        defaultValue={values?.title ?? ""}
                                                        value={values?.title ?? ""}
                                                        onValueChange={({ value }) => setFieldValue("title", value || "")}
                                                        style={{ caretColor: 'var(--gemboards-primary-color)' }}
                                                    >
                                                        <Editable.Preview width="100%" whiteSpace="pre-wrap" wordBreak="break-word" />
                                                        <Editable.Textarea
                                                            autoComplete="off"
                                                            border="none"
                                                            outline="none"
                                                            resize="none"
                                                            overflow="hidden"
                                                            width="100%"
                                                            onInput={handleResize}
                                                            onFocus={handleResize}
                                                        />
                                                    </Editable.Root>
                                                )}

                                                {resizeCard === "lg" && (
                                                    <Sidebar
                                                        {...props}
                                                    />
                                                )}

                                                {resizeCard === "xl" && (
                                                    <Medium
                                                        {...props}
                                                    />
                                                )}

                                                {resizeCard === "full" && (
                                                    <Full
                                                        {...props}
                                                    />
                                                )}
                                            </>
                                        )
                                    }}
                                </Formik>

                                <Drawer.CloseTrigger asChild>
                                    <CloseButton onClick={onDrawerClose} size="xs" border="1px solid var(--gemboards-border-color)" top="12px" right="24px">
                                        <AiOutlineClose />
                                    </CloseButton>
                                </Drawer.CloseTrigger>
                            </Drawer.Content>
                        )}
                    </Drawer.Positioner>
                </Portal>
            </Drawer.Root>
        </>
    )
};

export const ViewTaskDetails = ({ isBacklog, setColumns }) => {
    const query = useQuery();
    const taskId = query.get("task_id");

    const { data: kanbanBoards, scrumBoards } = useSelector(state => state.boards);

    const boards = useMemo(
        () => [...kanbanBoards, ...scrumBoards],
        [kanbanBoards, scrumBoards]
    );

    const findCardInBoard = (board, taskId) => {
        const id = Number(taskId);

        if (board.board_type === "scrum") {
            let foundCard = null;

            if (board.backlog_cards?.length) {
                foundCard = board.backlog_cards.find(c => Number(c.task_id) === id);
            }

            if (!foundCard && board.sprints?.length) {
                for (const sprint of board.sprints) {
                    const card = sprint.cards?.find(c => Number(c.task_id) === id);
                    if (card) {
                        foundCard = card;
                        break;
                    }
                }
            }

            return foundCard || null;
        }

        if (board.columns?.length) {
            for (const col of board.columns) {
                const card = col.cards?.find(c => Number(c.task_id) === id);
                if (card) return card;
            }
        }

        return null;
    };

    const card = useMemo(() => {
        if (!taskId) return null;
        for (const board of boards) {
            const found = findCardInBoard(board, taskId);
            if (found) return found;
        }
        return null;
    }, [taskId, boards]);

    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        setIsOpen(!!card);
    }, [card]);

    if (!card) return null;

    return (
        <ViewTask
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            card={card}
            isBacklog={isBacklog}
        />
    );
};

export default ViewTask;
