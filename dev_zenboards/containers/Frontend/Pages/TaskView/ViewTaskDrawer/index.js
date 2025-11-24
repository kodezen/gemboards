import React, { useState, useEffect, useMemo } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Text, Icon, Drawer, Portal, CloseButton, Skeleton, Editable, } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import axios from 'axios';
import AutoSave from '@ZBComponents/Formik/AutoSave';
import { updateCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import { ajax_url, zenboards_nonce, useQuery, } from '@ZBUtils/helper';
import { RiArrowRightSLine, } from 'react-icons/ri';
import { LuFlag, } from 'react-icons/lu';
import ZenBoardsTooltip from '@ZBComponents/ZenBoardsTooltip';
import { FiExternalLink } from 'react-icons/fi';
import { commonBtn } from '../../../../../../assets/scss/chakra';
import { fullIcon, mediumIcon, sidebarIcon } from '../../../../../../assets/staticIcons';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import Sidebar from './components/ViewTaskDetails/Sidebar';
import Medium from './components/ViewTaskDetails/Medium';
import Full from './components/ViewTaskDetails/Full';

const priorityOptions = [
    { value: 'high', label: <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><LuFlag color="#C9372C" /> {__('High', 'zenboards')}</Text> },
    { value: 'medium', label: <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><LuFlag color="#E2B203" /> {__('Medium', 'zenboards')}</Text> },
    { value: 'low', label: <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><LuFlag color="#454F59" /> {__('Low', 'zenboards')}</Text> },
];

const ViewTask = ({ isOpen, setIsOpen, card: cardData, isBacklog, disableAssigneeEdit = false, }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const projects = useSelector(state => state.projects.data);
    const { data: kanabanBoards, scrumBoards } = useSelector((state) => state.boards);
    const boards = [...kanabanBoards, ...scrumBoards];
    const currentBoard = boards.find((b) => Number(b.id) === Number(cardData?.board_id));
    const [uploadedPreviews, setUploadedPreviews] = useState([]);
    const [isEditingDesc, setIsEditingDesc] = useState(false);
    const [isOpenChecklistPopover, setOpenChecklistPopover] = useState(false);
    const [resizeCard, setResizeCard] = useState("lg");

    const onDrawerClose = () => {
        navigate(`/boards/${cardData?.board_id}`);
        setIsOpen(false)
    };

    const uploadFile = async (file) => {
        const formData = new FormData();
        formData.append('action', `zenboards/upload_task_attachment`);
        formData.append('task_id', cardData.task_id);
        formData.append('file', file);
        formData.append('security', zenboards_nonce);

        const response = await axios.post(ajax_url, formData);
        if (response.data?.success && response.data?.data?.file_url) {
            setUploadedPreviews((prev) => prev.length > 0 ? [...prev, { url: response.data.data.file_url, id: response.data.data.id }] : [{ url: response.data.data.file_url, id: response.data.data.id }]);
        }
    };

    const onSubmitHandler = (values, actions) => {
        const { labels, due_date, assignees, ...rest } = values;
        actions.setSubmitting(true)
        dispatch(updateCard({
            ...rest,
            labels: labels.length > 0 ? labels : "",
            due_date: due_date ? due_date : "",
            assignees: assignees.map(item => item.id).join(','),
        })).then(({ payload }) => {
            actions.setValues({ ...values, labels, due_date, assignees, ...payload.data })
            actions.setSubmitting(false)
        })
    };

    const currentProject = projects?.find(
        (p) => Number(p.id) === Number(currentBoard?.project_id)
    );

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

    return (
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
                    <Drawer.Content>
                        <Formik
                            enableReinitialize
                            initialValues={{
                                ...cardData,
                            }}
                            onSubmit={onSubmitHandler}
                        >
                            {({ values, setFieldValue }) => {
                                const hasAssignees = values?.assignees && values?.assignees?.length > 0;

                                return (
                                    <>
                                        <AutoSave />

                                        <Drawer.Header padding="12px 24px" borderBottom="1px solid var(--zenboards-border-color)">
                                            <Drawer.Title fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--zenboards-font-color)" padding="0 12px 8px 0">
                                                {currentProject ? (
                                                    <>
                                                        {__("Project", "zenboards")} <Icon as={RiArrowRightSLine} boxSize="16px" margin="0 12px" /> {currentProject?.title}
                                                    </>
                                                ) : (
                                                    <Skeleton height="5" width="50%" />
                                                )}
                                            </Drawer.Title>

                                            <Flex gap={1} mr="36px">
                                                <ZenBoardsTooltip content={__("Open in new tab", "zenboards")} position="bottom" suffix="board-header">
                                                    <Button {...commonBtn} variant="plain" p="6px" size="xs" border="1px solid var(--zenboards-border-color)" _hover={{ bg: "var(--zenboards-secondary-color)" }} onClick={handleOpenNewTab}>
                                                        <FiExternalLink />
                                                    </Button>
                                                </ZenBoardsTooltip>

                                                <ZBMenu
                                                    btnStyles={{ height: "auto", minWidth: "auto", padding: "6px", border: "1px solid var(--zenboards-border-color)", bg: "#FFF", }}
                                                    open={resizeCard === "lg" ? sidebarIcon() : resizeCard === "xl" ? mediumIcon() : fullIcon()}
                                                    items={[
                                                        {
                                                            label: __("Sidebar", "zenboards"),
                                                            value: "sidebar",
                                                            icon: sidebarIcon(),
                                                            onClick: () => setResizeCard("lg"),
                                                        },
                                                        {
                                                            label: __("Medium Screen", "zenboards"),
                                                            value: "medium",
                                                            icon: mediumIcon(),
                                                            onClick: () => setResizeCard("xl"),
                                                        },
                                                        {
                                                            label: __("Full Screen", "zenboards"),
                                                            value: "full",
                                                            icon: fullIcon(),
                                                            onClick: () => setResizeCard("full"),
                                                        },
                                                    ]}
                                                />
                                            </Flex>
                                        </Drawer.Header>

                                        {resizeCard !== "full" && (
                                            <Editable.Root
                                                fontSize="24px"
                                                fontWeight="600"
                                                color="var(--zenboards-font-black)"
                                                p={6}
                                                textAlign="start"
                                                defaultValue={values?.title ?? ""}
                                                value={values?.title ?? ""}
                                                onValueChange={({ value }) => setFieldValue("title", value || "")}
                                                style={{ caretColor: 'var(--zenboards-primary-color)' }}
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
                                                stageOptions={stageOptions}
                                                currentBoard={currentBoard}
                                                dispatch={dispatch}
                                                cardData={cardData}
                                                values={values}
                                                setFieldValue={setFieldValue}
                                                isEditingDesc={isEditingDesc}
                                                isOpenChecklistPopover={isOpenChecklistPopover}
                                                setOpenChecklistPopover={setOpenChecklistPopover}
                                                priorityOptions={priorityOptions}
                                                currentColumn={currentColumn}
                                                hasAssignees={hasAssignees}
                                                uploadedPreviews={uploadedPreviews}
                                                setIsEditingDesc={setIsEditingDesc}
                                                setCardStagePosition={setCardStagePosition}
                                                cardStagePosition={cardStagePosition}
                                                disableAssigneeEdit={disableAssigneeEdit}
                                                formatForEdit={formatForEdit}
                                                uploadFile={uploadFile}
                                            />
                                        )}

                                        {resizeCard === "xl" && (
                                            <Medium
                                                stageOptions={stageOptions}
                                                currentBoard={currentBoard}
                                                dispatch={dispatch}
                                                cardData={cardData}
                                                values={values}
                                                setFieldValue={setFieldValue}
                                                isEditingDesc={isEditingDesc}
                                                isOpenChecklistPopover={isOpenChecklistPopover}
                                                setOpenChecklistPopover={setOpenChecklistPopover}
                                                priorityOptions={priorityOptions}
                                                currentColumn={currentColumn}
                                                hasAssignees={hasAssignees}
                                                uploadedPreviews={uploadedPreviews}
                                                setIsEditingDesc={setIsEditingDesc}
                                                setCardStagePosition={setCardStagePosition}
                                                cardStagePosition={cardStagePosition}
                                                disableAssigneeEdit={disableAssigneeEdit}
                                                formatForEdit={formatForEdit}
                                                uploadFile={uploadFile}
                                            />
                                        )}

                                        {resizeCard === "full" && (
                                            <Full
                                                stageOptions={stageOptions}
                                                currentBoard={currentBoard}
                                                dispatch={dispatch}
                                                cardData={cardData}
                                                values={values}
                                                setFieldValue={setFieldValue}
                                                isEditingDesc={isEditingDesc}
                                                isOpenChecklistPopover={isOpenChecklistPopover}
                                                setOpenChecklistPopover={setOpenChecklistPopover}
                                                priorityOptions={priorityOptions}
                                                currentColumn={currentColumn}
                                                hasAssignees={hasAssignees}
                                                uploadedPreviews={uploadedPreviews}
                                                setIsEditingDesc={setIsEditingDesc}
                                                setCardStagePosition={setCardStagePosition}
                                                cardStagePosition={cardStagePosition}
                                                disableAssigneeEdit={disableAssigneeEdit}
                                                formatForEdit={formatForEdit}
                                                uploadFile={uploadFile}
                                                handleResize={handleResize}
                                            />
                                        )}
                                    </>
                                )
                            }}
                        </Formik>

                        <Drawer.CloseTrigger asChild>
                            <CloseButton onClick={onDrawerClose} size="xs" border="1px solid var(--zenboards-border-color)" top="12px" right="24px" />
                        </Drawer.CloseTrigger>
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root>
    )
};

export const ViewTaskDetails = ({ isBacklog }) => {
    const query = useQuery();
    const taskId = query.get("task_id");

    const { data: kanabanBoards, scrumBoards } = useSelector(state => state.boards);

    const boards = useMemo(
        () => [...kanabanBoards, ...scrumBoards],
        [kanabanBoards, scrumBoards]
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
