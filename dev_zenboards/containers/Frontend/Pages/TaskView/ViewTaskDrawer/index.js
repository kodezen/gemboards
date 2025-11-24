import React, { useState, useEffect, useMemo } from 'react';
import { __ } from '@wordpress/i18n';
import {
    Box, Button, Flex, Text, Icon, Drawer, Portal, CloseButton, Skeleton, Editable, AvatarGroup, Avatar,
} from '@chakra-ui/react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import axios from 'axios';
import Select from 'react-select';
import AutoSave from '@ZBComponents/Formik/AutoSave';
import MentionParser from '@ZBComponents/Mention/MentionParser';
import Labels from './Labels/index';
import CardDate from './components/cardDate/index';
import { moveCard, updateCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import { ajax_url, zenboards_nonce, capitalizeFirstLetter, useQuery, plugin_root_url, } from '@ZBUtils/helper';
import { RiArrowDownSLine, RiArrowRightSLine, RiCloseLargeLine } from 'react-icons/ri';
import { GoPlus } from 'react-icons/go';
import { LuFlag, LuFullscreen, LuPencilLine, LuTag } from 'react-icons/lu';
import { loadingIcon } from '../../../../../../assets/icons';
import ZBTabs from '@ZBComponents/Chakra/Tabs';
import RenderTabContent from './RenderTabContent';
import { FaRegFileAlt, FaRegUser } from 'react-icons/fa';
import { IoIosCheckboxOutline, IoMdCloseCircle } from 'react-icons/io';
import { CustomOption, CustomSingleValue, PriorityPlaceholder } from '@ZBComponents/ZenSelect';
import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers';
import { MdPersonAddAlt1 } from 'react-icons/md';
import ResizeAbleTextArea from '@ZBComponents/ResizeAbleTextArea';
import { removeMemberFromCard } from '@ZBRedux/slices/BoardSlice/cardMember/cardMember';
import CheckListPopover from './Checklist/CheckListPopover';
import ZenBoardsTooltip from '@ZBComponents/ZenBoardsTooltip';
import AttachmentViewer from '@ZBComponents/AttachmentViewer';
import { FiExternalLink } from 'react-icons/fi';
import { PiResizeThin } from "react-icons/pi";
import { commonBtn } from '../../../../../../assets/scss/chakra';
import { BsReverseLayoutSidebarReverse } from 'react-icons/bs';
import { fullIcon, mediumIcon, sidebarIcon } from '../../../../../../assets/staticIcons';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';

const priorityOptions = [
    { value: 'high', label: <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><LuFlag color="#C9372C" /> {__('High', 'zenboards')}</Text> },
    { value: 'medium', label: <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><LuFlag color="#E2B203" /> {__('Medium', 'zenboards')}</Text> },
    { value: 'low', label: <Text as="span" display="flex" alignItems="center" gap="6px" fontSize="14px"><LuFlag color="#454F59" /> {__('Low', 'zenboards')}</Text> },
];

const ViewTask = ({ isOpen, setIsOpen, card: cardData, disableAssigneeEdit = false, }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const projects = useSelector(state => state.projects.data);
    const boards = useSelector((state) => state.boards);
    const currentBoard = boards?.data.find((b) => Number(b.id) === Number(cardData?.board_id));
    const [uploadedPreviews, setUploadedPreviews] = useState([]);
    const [isEditingDesc, setIsEditingDesc] = useState(false);
    const [isOpenChecklistPopover, setOpenChecklistPopover] = useState(false);
    const [resizeCard, setResizeCard] = useState("lg");

    const tabsData = [
        {
            label: __("All", "zenboards"),
            value: "all",
            content: <RenderTabContent data={[...cardData?.comments ?? [], ...cardData?.activity ?? []]} isComment={false} isActivity={false} cardData={cardData} />
        },
        {
            label: __("Comments", "zenboards"),
            value: "comments",
            content: <RenderTabContent data={cardData?.comments ?? []} isComment={true} isActivity={false} cardData={cardData} />
        },
    ]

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

    const [positionOptions, setPositionOptions] = useState([]);

    const stageOptions = currentBoard?.columns?.map((column) => ({
        value: column.id,
        label: column.title,
    }));

    const currentColumn = currentBoard?.columns?.find((column) => column.id === cardData.column_id);
    const [cardStagePosition, setCardStagePosition] = useState({
        column_id: "",
        sort_order: 0
    });

    useEffect(() => {
        if (!cardStagePosition?.column_id || !currentBoard) return;

        const columnId = Number(cardStagePosition.column_id);
        const targetColumn = currentBoard?.columns?.find(
            (col) => Number(col.id) === columnId
        );

        if (!targetColumn) {
            setPositionOptions([]);
            return;
        }

        const totalCards = targetColumn.cards?.length ?? 0;
        const options = Array.from({ length: totalCards + 1 }, (_, i) => ({
            value: i + 1,
            label: i + 1,
        }));

        setPositionOptions(options);
    }, [cardStagePosition?.column_id, currentBoard]);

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

                                        <Drawer.Body p="0 24px 24px 24px"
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
                                        >
                                            {/* STATUS */}
                                            <Flex alignItems="center" mb={2}>
                                                <Flex gap={2} alignItems="center" minW="140px">
                                                    <Icon boxSize="16px">{loadingIcon}</Icon>
                                                    <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">
                                                        {__('Stage', 'zenboards')}
                                                    </Text>
                                                </Flex>

                                                <Select
                                                    name='move_task.column_id'
                                                    options={stageOptions}
                                                    placeholder={<>
                                                        {currentBoard?.columns?.find(column => column?.id === cardData?.column_id)?.title ? (
                                                            __(capitalizeFirstLetter(currentBoard?.columns?.find(column => column?.id === cardData?.column_id)?.title), "zenboards")
                                                        ) : (
                                                            __("Move card", "zenboards")
                                                        )}
                                                        <Icon as={RiArrowDownSLine} size="sm" />
                                                    </>}
                                                    classNamePrefix="zenboards-select"
                                                    className="zenboards-select zenboards-select--clear zenboards-select--move-card"
                                                    components={{
                                                        Option: CustomOption,
                                                        SingleValue: CustomSingleValue,
                                                        Placeholder: PriorityPlaceholder
                                                    }}
                                                    onChange={(option) => {
                                                        setCardStagePosition({
                                                            ...cardStagePosition,
                                                            column_id: option.value
                                                        })
                                                        dispatch(moveCard({
                                                            column_id: option.value,
                                                            card_id: cardData.id,
                                                            board_id: parseInt(cardData.board_id),
                                                        }))
                                                    }}
                                                    defaultValue={{
                                                        value: currentColumn?.id,
                                                        label: currentColumn?.title,
                                                    }}
                                                />
                                            </Flex>

                                            {/* ASSIGNEE */}
                                            <Flex alignItems="center" mb={2} height="32px">
                                                <Flex gap={2} alignItems="center" minW="140px">
                                                    <Icon as={FaRegUser} boxSize="16px"></Icon>
                                                    <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">
                                                        {__('Assignee', 'zenboards')}
                                                    </Text>
                                                </Flex>

                                                <SelectAndAddMembers
                                                    btnTitle={
                                                        <>
                                                            {hasAssignees ? (
                                                                <AvatarGroup
                                                                    size="xs"
                                                                    stacking="last-on-top"
                                                                    cursor="pointer"
                                                                >
                                                                    {values.assignees.map((item) => (
                                                                        <Avatar.Root
                                                                            key={item.name || item.id}
                                                                            className="zenboards-avatar"
                                                                            boxSize={6}
                                                                            size="xs"
                                                                            cursor="pointer"
                                                                        >
                                                                            <Avatar.Fallback name={item.name || item.id} />
                                                                            <Avatar.Image
                                                                                src={item?.avatar ? item?.avatar : plugin_root_url + "/assets/images/avatar_placeholder.png"}
                                                                                boxSize="24px"
                                                                            />
                                                                            {!disableAssigneeEdit && (
                                                                                <Button
                                                                                    position="absolute"
                                                                                    top="-4px"
                                                                                    left="-4px"
                                                                                    bg="red"
                                                                                    color="#fff"
                                                                                    borderRadius="50%"
                                                                                    padding="2px"
                                                                                    width="auto"
                                                                                    minWidth="auto"
                                                                                    height="auto"
                                                                                    border={'1px solid var(--zenboards-border-color)'}
                                                                                    className='zenboards-avatar-btn'
                                                                                    onClick={(e) => {
                                                                                        e.stopPropagation();
                                                                                        dispatch(removeMemberFromCard({ board_id: values.board_id, column_id: values.column_id, card_id: values.id, user_id: item.id }));
                                                                                    }}
                                                                                >
                                                                                    <Icon as={RiCloseLargeLine} color='#fff' boxSize="8px" />
                                                                                </Button>
                                                                            )}
                                                                        </Avatar.Root>
                                                                    ))}
                                                                </AvatarGroup>
                                                            ) : <MdPersonAddAlt1 />}
                                                        </>
                                                    }
                                                    btnIcon=""
                                                    margin="4px"
                                                    btnBorder='1px solid transparent'
                                                    assignees={values?.assignees}
                                                    addAction={(member) => {
                                                        const members = values?.assignees;
                                                        setFieldValue("assignees", [...members, member])
                                                    }}
                                                    removeAction={(member) => {
                                                        dispatch(removeMemberFromCard({ board_id: values.board_id, column_id: values.column_id, card_id: values.id, user_id: member.id }));
                                                    }}
                                                />
                                            </Flex>

                                            {/* DATE */}
                                            <CardDate cardData={cardData} />

                                            {/* PRIORITY */}
                                            <Flex alignItems="center" mb="14px">
                                                <Flex gap={2} alignItems="center" minW="140px">
                                                    <Icon as={LuFlag} boxSize="16px" />
                                                    <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">
                                                        {__('Priority', 'zenboards')}
                                                    </Text>
                                                </Flex>

                                                <Select
                                                    name="priority"
                                                    options={priorityOptions}
                                                    placeholder={
                                                        <Text color="#586774" fontSize="12px" lineHeight="16px" fontWeight="500" cursor="pointer" p="8px 4px">{__('Select Priority', 'zenboards')}</Text>
                                                    }
                                                    classNamePrefix="zenboards-select"
                                                    className="zenboards-select zenboards-select--task-view-priority"
                                                    value={
                                                        priorityOptions.find(
                                                            opt =>
                                                                opt.value === values?.priority?.slug ||
                                                                opt.value === values.priority
                                                        ) || null
                                                    }
                                                    onChange={(selected) => {
                                                        const currentValue = values?.priority?.slug || values.priority;
                                                        if (selected?.value === currentValue) {
                                                            setFieldValue("priority", "");
                                                        } else {
                                                            setFieldValue("priority", selected?.value || "");
                                                        }
                                                    }}
                                                    isSearchable={false}
                                                />
                                            </Flex>

                                            {/* LABELS */}
                                            <Flex alignItems="center" mb="14px">
                                                <Flex gap={2} alignItems="center" minW="140px">
                                                    <Icon as={LuTag} boxSize="16px" />
                                                    <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">
                                                        {__('Label', 'zenboards')}
                                                    </Text>
                                                </Flex>
                                                <Labels cardData={cardData} />
                                            </Flex>

                                            {/* DESCRIPTION */}
                                            <Flex alignItems={"flex-start"} mb={2}>
                                                <Flex gap={2} alignItems="center" minWidth="140px" mt={"6px"}>
                                                    <Icon as={LuPencilLine} boxSize="16px" />
                                                    <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">
                                                        {__("Description", "zenboards")}
                                                    </Text>
                                                </Flex>

                                                {isEditingDesc ? (
                                                    <ResizeAbleTextArea
                                                        name="description"
                                                        placeholder={__('Add a description...', 'zenboards')}
                                                        size="xs"
                                                        autoFocus
                                                        maxHeight="200px"
                                                        border="none"
                                                        padding="8px"
                                                        fontSize="14px"
                                                        fontWeight="400"
                                                        lineHeight="20px"
                                                        style={{ caretColor: 'var(--zenboards-primary-color)', outlineColor: 'transparent' }}
                                                        value={formatForEdit(values?.description)}
                                                        onChange={(e) => {
                                                            const val = e.target.value;
                                                            const htmlValue = val.replace(/\n/g, "<br>");
                                                            setFieldValue('description', htmlValue);
                                                        }}
                                                        onBlur={() => {
                                                            setIsEditingDesc(false);
                                                        }}
                                                    />
                                                ) : (
                                                    <Box onClick={() => setIsEditingDesc(true)} cursor="text" flex="1">
                                                        {values?.description ? (
                                                            <MentionParser
                                                                htmlString={values?.description}
                                                                color="var(--zenboards-font-black)"
                                                                fontSize="14px"
                                                                fontWeight="400"
                                                                lineHeight="20px"
                                                                padding="8px"
                                                                bg="var(--zenboards-secondary-color)"
                                                                wordBreak="break-all"
                                                                isShowMoreOption={false}
                                                            />
                                                        ) : (
                                                            <Text color="#586774" fontSize="12px" lineHeight="16px" fontWeight="500" cursor="pointer" p="8px 4px">Add description...</Text>
                                                        )}
                                                    </Box>
                                                )}
                                            </Flex>

                                            <Flex gap={2} padding="16px 0">
                                                <Button onClick={() => document.getElementById('fileInput').click()} display="flex" gap={1} alignItems="center" border="1px solid var(--zenboards-border-color)" bg="transparent" color="#454F59">
                                                    <GoPlus /> {__("Attachments", "zenboards")}
                                                </Button>

                                                <Button onClick={() => setOpenChecklistPopover(true)} display="flex" gap={1} alignItems="center" border="1px solid var(--zenboards-border-color)" bg="transparent" color="#454F59">
                                                    <IoIosCheckboxOutline /> {__("Checklist", "zenboards")}
                                                </Button>
                                            </Flex>

                                            {/* Attachments */}
                                            {values?.attachments.length > 0 && (
                                                <Flex padding="16px 0" direction="column">
                                                    <Flex alignItems="center" justifyContent="space-between" mb={4}>
                                                        <Text fontSize="16px" fontWeight="500" lineHeight="24px">
                                                            {__("Attachments", "zenboards")}
                                                        </Text>

                                                        <ZenBoardsTooltip content={__("Upload attachments", "zenboards")} position="left">
                                                            <Button
                                                                onClick={() => document.getElementById('fileInput').click()}
                                                                size="xs"
                                                                bg="transparent"
                                                                color="var(--zenboards-font-black)"
                                                                height="auto"
                                                                minWidth="auto"
                                                                padding="8px"
                                                                border="1px solid var(--zenboards-border-color)"
                                                            >
                                                                <GoPlus />
                                                            </Button>
                                                        </ZenBoardsTooltip>
                                                    </Flex>

                                                    {values?.attachments.length > 0 && (
                                                        <Flex wrap="wrap" gap="8px">
                                                            {values?.attachments.map((item, i) => (
                                                                <AttachmentViewer
                                                                    key={i}
                                                                    attachment={item}
                                                                    idx={i}
                                                                />
                                                            ))}
                                                        </Flex>
                                                    )}

                                                    {uploadedPreviews?.length > 0 && (
                                                        <Flex mt={3} wrap="wrap" gap="10px">
                                                            {uploadedPreviews?.map(({ url, id }, i) => (
                                                                <Box key={i} w="100px" h="100px" border="1px solid #ddd" borderRadius="6px" display={'flex'} alignItems={'center'} justifyContent={'center'} position={'relative'}>
                                                                    {(url?.includes(".jpg") ||
                                                                        url?.includes(".jpeg") ||
                                                                        url?.includes(".png")) ? (
                                                                        <img src={url} alt="Attachment" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                                                    ) : (
                                                                        <Icon margin={'auto'} as={FaRegFileAlt} width={'40px'} height={'40px'} />
                                                                    )}
                                                                    <Button bg={'transparent'} border={"none"} outline={"none"} onClick={() => removeAttachments(id)} position={'absolute'} top={'-20px'} right={'-25px'}>
                                                                        <Icon as={IoMdCloseCircle} color={"red"} />
                                                                    </Button>
                                                                </Box>
                                                            ))}
                                                        </Flex>
                                                    )}
                                                </Flex>
                                            )}

                                            {/* Checklist */}
                                            <CheckListPopover
                                                isOpenChecklistPopover={isOpenChecklistPopover}
                                                setOpenChecklistPopover={setOpenChecklistPopover}
                                            />

                                            <input
                                                id="fileInput"
                                                type="file"
                                                multiple
                                                hidden
                                                onChange={(e) => Array.from(e.target.files).forEach(uploadFile)}
                                            />

                                            <ZBTabs
                                                tabs={tabsData}
                                                defaultValue="all"
                                            // onValueChange={({ value }) => setTabValue(value)}
                                            />
                                        </Drawer.Body>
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

export const ViewTaskDetails = () => {
    const query = useQuery();
    const taskId = query.get('task_id');
    const boards = useSelector(state => state.boards.data);

    const card = useMemo(() => {
        if (!taskId || !boards) return null;
        for (const board of boards) {
            if (board.columns) {
                for (const column of board.columns) {
                    const cardFound = column.cards?.find(c => String(c.task_id) === String(taskId));
                    if (cardFound) return cardFound;
                }
            }
        }
        return null;
    }, [taskId, boards]);

    const [isOpen, setIsOpen] = useState(!!card);

    useEffect(() => {
        setIsOpen(!!card);
    }, [card]);

    if (!card) return null;

    return <ViewTask isOpen={isOpen} setIsOpen={setIsOpen} card={card} />;
};

export default ViewTask;
