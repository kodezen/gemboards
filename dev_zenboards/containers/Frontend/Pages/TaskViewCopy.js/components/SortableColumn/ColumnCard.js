import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Text, Input, Icon, Table } from '@chakra-ui/react';
import { Avatar, AvatarGroup } from "@chakra-ui/react"
import { copyToClipboard, formatDateTimeRange, plugin_root_url, site_url } from '@ZBUtils/helper';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import { useDispatch, useSelector } from 'react-redux';
import { archiveCard, deleteCard, updateCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers';
import { addMemberToCard, removeMemberFromCard } from '@ZBRedux/slices/BoardSlice/cardMember/cardMember';
// import { areAllKeysFilled } from '../../containers/frontend/Pages/TaskView/helper.js';
// import CustomDateDropdown from '@ZBContainers/frontend/Pages/TaskViewCopy.js/ViewTaskDrawer/CustomDateSelector';
import ZBTable from '@ZBComponents/Chakra/ZBTable';
import Select from "react-select";
import { useNavigate, useParams } from 'react-router-dom';
import { useFormikContext } from 'formik';

//icons
import { MdOutlineEdit } from "react-icons/md";
import { HiOutlineDuplicate } from "react-icons/hi";
import { IoShareOutline, IoShuffle } from "react-icons/io5";
import { LuArchive, LuCheck } from "react-icons/lu";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegCalendarAlt } from "react-icons/fa";
import { CiFlag1 } from 'react-icons/ci';
import { RxDragHandleDots2 } from 'react-icons/rx';
import { GoPlus } from 'react-icons/go';
import { RiCloseLargeLine } from 'react-icons/ri';
import CustomDateDropdown from '../../ViewTaskDrawer/CustomDateSelector.js';

const ColumnCard = ({
    cardData,
    title,
    assignee = [],
    columnId,
    cardId,
    taskId,
    cardIndex,
    columnIndex,
    openCardId,
    setOpenCardId,
    disableAssigneeEdit = false,
    listeners
}) => {
    const boards = useSelector((state) => state.boards);
    const { boardId: urlBoardId } = useParams();

    const { values, setFieldValue, handleSubmit } = useFormikContext();
    const formCard = values || {};

    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [titleDraft, setTitleDraft] = useState(title);
    useEffect(() => setTitleDraft(formCard?.title ?? title ?? ''), [formCard?.title, title]);

    const [searchQuery, setSearchQuery] = useState('');
    const [filteredMembers, setFilteredMembers] = useState([]);
    const [isOpenAddDate, setOpenAddDate] = useState(false);
    const [openAddMembers, setOpenAddMembers] = useState(false);

    const { boardId } = useParams();

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const currentBoardMembers = boards?.data.find((item) => parseInt(item.id) === parseInt(boardId))?.board_assignee || [];

    const handleAssigneeMemberToCard = (member) => {
        const userId = member?.ID || member?.id;
        dispatch(addMemberToCard({ board_id: boardId, column_id: columnId, card_id: cardId, user_id: userId }));

        // Reflect in Formik immediately for dynamic UI
        const existing = Array.isArray(formCard?.assignee) ? formCard.assignee : [];
        const already = existing.some(a => (a?.ID || a?.id) === userId);
        const memberObj = {
            id: userId,
            name: member?.name,
            src: member?.src,
        };
        const next = already ? existing : [...existing, memberObj];

        setFieldValue('assignee', next);
        setFieldValue('task_id', taskId);
    };

    const handleRemoveMember = (member) => {
        const userId = member?.ID || member?.id;
        dispatch(removeMemberFromCard({ board_id: boardId, column_id: columnId, card_id: cardId, user_id: userId }));

        const existing = Array.isArray(formCard?.assignee) ? formCard.assignee : [];
        const next = existing.filter(a => (a?.ID || a?.id) !== userId);
        setFieldValue('assignee', next);
        setFieldValue('task_id', taskId);
        // handleSubmit(); // optional
    };

    const shouldRender = openCardId === cardId && !disableAssigneeEdit;

    useEffect(() => {
        if (searchQuery) {
            const filteredMembers = currentBoardMembers.filter((member) => member?.name?.toLowerCase().includes(searchQuery.toLowerCase()));
            setFilteredMembers(filteredMembers);
        } else setFilteredMembers(currentBoardMembers);
    }, [searchQuery]);

    const tabView = localStorage.getItem("zenboard-board-type-view");
    const isListTab = tabView === "List";

    const priorityOptions = [
        { value: 'high', label: <Text as="span" color="#C9372C" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('High', 'zenboards')}</Text> },
        { value: 'medium', label: <Text as="span" color="#E2B203" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('Medium', 'zenboards')}</Text> },
        { value: 'low', label: <Text as="span" color="#454F59" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('Low', 'zenboards')}</Text> },
    ];

    function handleDone() {
        const trimmed = (titleDraft ?? '').trim();
        if (!trimmed) { setIsEditingTitle(false); return; }

        setFieldValue('title', trimmed);
        dispatch(updateCard({
            id: taskId,
            board_id: boardId,
            column_id: columnId,
            title: trimmed,
        }));

        setIsEditingTitle(false);
    }

    const columnTile = (
        isEditingTitle ? (
            <Flex align="center" gap="8px" w="full">
                <Input
                    size="sm"
                    value={titleDraft}
                    focusRing={"none"}
                    onChange={(e) => setTitleDraft(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleDone();
                        if (e.key === 'Escape') { setIsEditingTitle(false); setTitleDraft(formCard?.title ?? title ?? ''); }
                    }}
                    autoFocus
                />
                <Button
                    aria-label="Priority"
                    size="xs"
                    color="var(--zenboards-text-color)"
                    borderRadius="4px"
                    border="1px solid #E0E4E8"
                    bg="#fff"
                    onClick={handleDone}
                >
                    <LuCheck />
                </Button>
            </Flex>
        ) : (
            <Flex align="center" gap="8px" w="full"
            {...listeners}
            // cursor={"pointer"}
            // onMouseDown={(e) => e.currentTarget.style.cursor = 'grabbing'}
            // onMouseUp={(e) => e.currentTarget.style.cursor = 'pointer'}
            // onMouseLeave={(e) => e.currentTarget.style.cursor = 'pointer'}
            >
                {/* {!isListTab && (
          <Button
            {...listeners}
            aria-label="drag"
            // as={RxDragHandleDots2}
            size="sm"
            variant="plain"
            minW="auto"
            height={"auto"}
            padding={0}
            color="var(--zenboards-text-color)"
            cursor="grab"
            zIndex="10"
            _hover={{ bg: 'transparent', color: 'gray.700' }}
            _active={{ cursor: 'grabbing' }}
          >
            <RxDragHandleDots2 />
          </Button>
        )} */}
                <Text fontSize={"sm"} fontWeight="normal" color="var(--zenboards-text-color)" userSelect="none">{titleDraft}</Text>
            </Flex>
        )
    );

    const columnMenu = (
        <ZBMenu
            btnStyles={{
                color: "var(--zenboards-text-color)",
                bg: "#fff",
                height: "auto",
                _hover: { bg: "var(--zenboards-border-color)", color: "var(--zenboards-text-color)" },
                padding: "4px",
            }}
            positioning={{ placement: "bottom-end" }}
            items={[
                { label: __("Edit", "zenboards"), value: "edit", icon: <MdOutlineEdit />, styles: { fontWeight: '600' }, onClick: () => setIsEditingTitle(true) },
                { label: __("Duplicate", "zenboards"), value: "duplicate", icon: <HiOutlineDuplicate />, tag: __('Comming Soon', 'zenboards'), disabled: true, styles: { fontWeight: '600' } },
                {
                    label: __("Share", "zenboards"),
                    value: "share",
                    icon: <IoShareOutline />,
                    styles: { fontWeight: '600' },
                    onClick: () => {
                        copyToClipboard(site_url + `/workspace/boards/${boardId}/?task_id=${taskId}&title=${(titleDraft || '').toLocaleLowerCase().replace(/\s+/g, '_')}`)
                    },
                },
                { label: __("Move", "zenboards"), value: "move", icon: <IoShuffle />, styles: { fontWeight: '600' } },
                { label: __("Archive", "zenboards"), value: "archive", icon: <LuArchive />, tag: __('Comming Soon', 'zenboards'), disabled: true, styles: { fontWeight: '600' }, onClick: () => dispatch(archiveCard({ columnId, cardId, boardId })) },
                {
                    label: __("Delete", "zenboards"),
                    value: "delete",
                    icon: <FaRegTrashCan />,
                    styles: { color: 'fg.error', fontWeight: '600', _hover: { bg: 'bg.error', color: 'fg.error' } },
                    onClick: () => dispatch(deleteCard({ columnId, cardId, boardId })),
                },
            ]}
        />
    );

    const dueDate = formCard?.due_date;
    const priorityValue = typeof formCard?.priority === 'string'
        ? formCard.priority
        : formCard?.priority?.name;

    const liveAssignees = Array.isArray(formCard?.assignee) ? formCard.assignee : assignee;

    return (
        <>
            {isListTab ? (
                <Table.ScrollArea>
                    <Table.Root size="sm">
                        <Table.Body>
                            <Table.Row>
                                <Table.Cell htmlWidth="55%">
                                    <Box
                                        display="flex"
                                        alignItems="center"
                                        justifyContent={"space-between"}
                                        onClick={() => {
                                            if (isEditingTitle) return;
                                            setOpenCardId(null);
                                            navigate(`/boards/${boardId}/?task_id=${taskId}&title=${(titleDraft || '').toLocaleLowerCase().replace(/\s+/g, '_')}`);
                                        }}
                                    >
                                        {columnTile}
                                        {columnMenu}
                                    </Box>
                                </Table.Cell>

                                <Table.Cell htmlWidth="15%">
                                    <>
                                        <AvatarGroup size="xs" stacking="last-on-top">
                                            {assignee && assignee?.length > 0 ? assignee.map((item) => (
                                                <Avatar.Root size="xs" key={item.name || item.id} position="relative" className="zenboards-avatar">
                                                    <Avatar.Fallback name={item.name} />
                                                    <Avatar.Image src={item?.src ? item?.src : plugin_root_url + "/assets/images/avatar_placeholder.png"} />
                                                    <Button
                                                        position="absolute"
                                                        top="-3px"
                                                        left="-3px"
                                                        bg="white"
                                                        borderRadius="50%"
                                                        padding="2px"
                                                        width={'12px'}
                                                        minWidth={'12px'}
                                                        height={'12px'}
                                                        border={'1px solid var(--zenboards-border-color)'}
                                                        cursor={'pointer'}
                                                        className='zenboards-avatar-btn'
                                                        onClick={() => handleRemoveMember(item)}
                                                    >
                                                        <Icon as={RiCloseLargeLine} color='red' w={'8px'} height={'8px'} />
                                                    </Button>
                                                </Avatar.Root>
                                            )) : "..."}
                                            <Avatar.Root size="xs" onClick={() => setOpenAddMembers(true)} cursor="pointer">
                                                <Avatar.Fallback>
                                                    <Icon as={GoPlus} fontSize="20px" />
                                                </Avatar.Fallback>
                                            </Avatar.Root>
                                        </AvatarGroup>

                                        {(openAddMembers) && (
                                            <SelectAndAddMembers
                                                members={filteredMembers}
                                                setSearchQuery={setSearchQuery}
                                                assignees={assignee}
                                                setIsOpen={setOpenAddMembers}
                                                suffix={openAddMembers ? 'task-modal' : 'task-modal-right'}
                                                addAction={handleAssigneeMemberToCard}
                                                removeAction={handleRemoveMember}
                                                top={"90%"}
                                                left={"-60%"}
                                            />
                                        )}
                                    </>
                                </Table.Cell>

                                <Table.Cell htmlWidth="15%">
                                    <>
                                        <Button
                                            fontSize="12px"
                                            fontWeight={dueDate ? "700" : "400"}
                                            color={dueDate ? "#141A24" : "#738496"}
                                            bg={"transparent"}
                                            height="auto"
                                            width="fit-content"
                                            display="flex"
                                            justifyContent={dueDate ? 'center' : 'flex-start'}
                                            lineHeight="16px"
                                            padding="8px 4px"
                                            onClick={() => { setOpenAddDate(prev => !prev); }}
                                            variant="plain"
                                        >
                                            {!dueDate && <FaRegCalendarAlt />}
                                            <Text ml="4px">{dueDate ? dueDate : __("Set Dates", "zenboards")}</Text>
                                        </Button>

                                        {(isOpenAddDate) && (
                                            <CustomDateDropdown
                                                setIsOpen={setOpenAddDate}
                                                columnIndex={columnIndex}
                                                cardIndex={cardIndex}
                                                cardData={formCard}
                                                top={"45px"}
                                                left={"-50%"}
                                                dropDownType={'listView'}
                                            />
                                        )}
                                    </>
                                </Table.Cell>

                                <Table.Cell htmlWidth="15%">
                                    <Select
                                        name="priority"
                                        options={priorityOptions}
                                        placeholder={
                                            <Text as="span" color="#454F59" display="flex" alignItems="center" gap="6px" fontSize="14px">
                                                <CiFlag1 /> {__('Select Priority', 'zenboards')}
                                            </Text>
                                        }
                                        className="zenboards-select zenboards-select--width-full zenboards-select--transparent zenboards-select--task-view-priority-in-row"
                                        classNamePrefix="zenboards-select"
                                        value={priorityOptions.find(opt => opt.value === priorityValue) || null}
                                        onChange={(e) => {
                                            setFieldValue('priority', e.value);
                                            handleSubmit();
                                        }}
                                    />
                                </Table.Cell>
                            </Table.Row>
                        </Table.Body>
                    </Table.Root>
                </Table.ScrollArea>
            ) : (
                <Box
                    cursor="pointer"
                    bg="#ffffff"
                    borderRadius="4px"
                    border="1px solid #ffffff"
                    display="flex"
                    flexDirection="column"
                    boxShadow="var(--zenboards-box-shadow)"
                    
                >
                    <Flex
                        padding="16px"
                        alignItems="center"
                        justifyContent="space-between"
                        borderBottom="1px solid var(--zenboards-border-color)"
                        onClick={() => {
                            if (isEditingTitle) return;
                            setOpenCardId(null);
                            navigate(`/boards/${boardId}/?task_id=${taskId}&title=${(titleDraft || '').toLocaleLowerCase().replace(/\s+/g, '_')}`);
                        }}
                    >
                        {columnTile}
                        {columnMenu}
                    </Flex>

                    <Flex
                        justifyContent="space-between"
                        alignItems="center"
                        padding="8px"
                        gap="12px"
                    >
                        {/* Date selector */}
                        <Box>
                            <Button
                                fontSize="12px"
                                fontWeight={dueDate ? "700" : "400"}
                                color={dueDate ? "#141A24" : "#738496"}
                                bg={"transparent"}
                                height="auto"
                                width="fit-content"
                                display="flex"
                                justifyContent={dueDate ? 'center' : 'flex-start'}
                                lineHeight="16px"
                                padding="8px 4px"
                                onClick={() => { setOpenAddDate(prev => !prev); }}
                                variant="plain"
                            >
                                {!dueDate && <FaRegCalendarAlt />}
                                <Text ml="4px">{dueDate ? dueDate : __("Set Dates", "zenboards")}</Text>
                            </Button>

                            {(isOpenAddDate) && (
                                <CustomDateDropdown
                                    setIsOpen={setOpenAddDate}
                                    columnIndex={columnIndex}
                                    cardIndex={cardIndex}
                                    cardData={formCard}
                                    top={"100%"}
                                    left={"0"}
                                    dropDownType={'listView'}
                                />
                            )}
                        </Box>
                        {/* Assignees (interactive, Formik live) */}
                        <Box>
                            <AvatarGroup size="xs" stacking="last-on-top">
                                {liveAssignees && liveAssignees?.length > 0 ? liveAssignees.map((item) => (
                                    <Avatar.Root size="xs" key={item.name || item.id} position="relative" className="zenboards-avatar">
                                        <Avatar.Fallback name={item.name} />
                                        <Avatar.Image src={item?.src ? item?.src : plugin_root_url + "/assets/images/avatar_placeholder.png"} />
                                        {!disableAssigneeEdit && (
                                            <Button
                                                position="absolute"
                                                top="-3px"
                                                left="-3px"
                                                bg="white"
                                                borderRadius="50%"
                                                padding="2px"
                                                width={'12px'}
                                                minWidth={'12px'}
                                                height={'12px'}
                                                border={'1px solid var(--zenboards-border-color)'}
                                                cursor={'pointer'}
                                                className='zenboards-avatar-btn'
                                                onClick={() => handleRemoveMember(item)}
                                            >
                                                <Icon as={RiCloseLargeLine} color='red' w={'8px'} height={'8px'} />
                                            </Button>
                                        )}
                                    </Avatar.Root>
                                )) : "..."}
                                {!disableAssigneeEdit && (
                                    <Avatar.Root size="xs" onClick={() => setOpenAddMembers(true)} cursor="pointer">
                                        <Avatar.Fallback>
                                            <Icon as={GoPlus} fontSize="20px" />
                                        </Avatar.Fallback>
                                    </Avatar.Root>
                                )}
                            </AvatarGroup>

                            {(openAddMembers) && (
                                <SelectAndAddMembers
                                    members={filteredMembers}
                                    setSearchQuery={setSearchQuery}
                                    assignees={liveAssignees}
                                    setIsOpen={setOpenAddMembers}
                                    suffix={openAddMembers ? 'task-modal' : 'task-modal-right'}
                                    addAction={handleAssigneeMemberToCard}
                                    removeAction={handleRemoveMember}
                                    top={"100%"}
                                    left={"3%"}
                                />
                            )}
                        </Box>
                    </Flex>
                </Box>
            )}
        </>
    );
};

export default ColumnCard;
