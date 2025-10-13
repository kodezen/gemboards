import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import Modal from '@ZComponents/Modal/Modal';
import MentionParser from '@ZComponents/Mention/MentionParser';
import { Box, Button, Flex, Image, Text, Textarea, Wrap, WrapItem, Heading, Icon, AvatarGroup, Avatar } from '@chakra-ui/react';
import RightActions from './RightActions';
import AvatarGroupList from '@ZComponents/AvatarGroup';
import { ajax_url, capitalizeFirstLetter, current_user_id, formatDateTimeRange, plugin_root_url, zenboards_nonce } from '@ZUtils/helper';
import Tab from '@ZComponents/Tab';
import { useNavigate } from 'react-router-dom';
import RenderTabContent from './RenderTabContent';
import CustomDateDropdown from './CustomDateSelector';
import { useDispatch, useSelector } from 'react-redux';
import SelectAndAddMembers from '@ZComponents/SelectAndAddMembers';
import { addMemberToCard, removeMemberFromCard } from '@ZRedux/slices/BoardSlice/cardMember/cardMember';
import MoveCardDropdown from './MoveCardDropdown';
import Labels from './Labels';
import axios from 'axios';
import AttachmentsModal from './AttachmentsModal';
import Select from 'react-select';
import Checklist from './Checklist';
import CheckListPopover from './Checklist/CheckListPopover';
import ZBDrawer from '@ZComponents/Chakra/ZBDrawer';
import { useFormikContext } from 'formik';
import ZBTabs from '@ZComponents/Chakra/Tabs';

//icons
import { LuUserRound, LuPencilLine } from "react-icons/lu";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FiUploadCloud } from "react-icons/fi";
import { GoTag } from "react-icons/go";
import { loadingIcon } from "../../../../../../assets/icons";
import { CiFlag1 } from 'react-icons/ci';
import { IoIosArrowDown, IoMdAddCircle } from 'react-icons/io';
import { CiSquareCheck } from "react-icons/ci";
import { GoPlus } from "react-icons/go";

import './styles.scss';

const priorityOptions = [
    { value: 'high', label: <Text as="span" color="#C9372C" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('High', 'zenboards')}</Text> },
    { value: 'medium', label: <Text as="span" color="#E2B203" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('Medium', 'zenboards')}</Text> },
    { value: 'low', label: <Text as="span" color="#454F59" display="flex" alignItems="center" gap="6px" fontSize="14px"><CiFlag1 /> {__('Low', 'zenboards')}</Text> },
];

const TaskModal = ({
    isOpen,
    setIsOpen,
    card: cardData,
    cardIndex,
    columnIndex
}) => {
    const boards = useSelector((state) => state.boards);
    const { setFieldValue, handleSubmit } = useFormikContext();
    const [filteredMembers, setFilteredMembers] = useState([]);
    const [tabValue, setTabValue] = useState('all');
    const [isOpenAddMembersFromRight, setOpenAddMembersFromRight] = useState(false);
    const [isOpenAddDateFromRight, setOpenAddDateFromRight] = useState(false);
    const [isOpenAddMembers, setOpenAddMembers] = useState(false);
    const [isOpenMoveCard, setIsOpenMoveCard] = useState(false);
    const [isEditingDesc, setIsEditingDesc] = useState(false);
    const [isOpenAddDate, setOpenAddDate] = useState(false);
    const [searchQuery, setSearchQuery] = useState(false);
    const [isOpenChecklistPopover, setOpenChecklistPopover] = useState(false);
    const [openAttachmentModal, setOpenAttachmentModal] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const currentBoard = boards?.data.find((item) => parseInt(item.board_id) === cardData?.board_id);
    const currentBoardMembers = currentBoard?.board_assignee;

    const tabsData = [
        {
            label: __("All", "zenboards"),
            value: "all",
            content: <RenderTabContent data={[...cardData?.comments ?? [], ...cardData?.activity ?? []]} isComment={false} isActivity={false} cardData={cardData} />
        },
        {
            label: __("Comments", "zenboards"),
            value: "comments",
            content: <RenderTabContent data={cardData?.comments ?? []} isComment={true} cardData={cardData} />
        },
        // {
        //     label: __("Activity", "zenboards"),
        //     value: "activity",
        //     content: <RenderTabContent data={cardData?.activity ?? []} isActivity={true} />
        // },
    ]

    const handleAddMember = (member) => {
        const memberData = { board_id: cardData.board_id, column_id: cardData?.column_id, card_id: cardData.id, user_id: member?.ID || member?.id };
        dispatch(addMemberToCard(memberData));
    }

    const handleRemoveMember = (member) => {
        const memberData = { board_id: cardData.board_id, column_id: cardData?.column_id, card_id: cardData.id, user_id: member?.ID || member?.id };
        dispatch(removeMemberFromCard(memberData));
    }

    useEffect(() => {
        if (searchQuery) {
            const filteredMembers = currentBoardMembers.filter((member) => member?.name.toLowerCase().includes(searchQuery.toLowerCase()));
            setFilteredMembers(filteredMembers);
        } else setFilteredMembers(currentBoardMembers);
    }, [searchQuery, currentBoardMembers]);

    const isCurrentUserInThisTask = cardData?.assignee?.find((member) => member?.id === parseInt(current_user_id));
    const [uploadedPreviews, setUploadedPreviews] = useState([]);

    // Drag and Drop upload and Control + V upload all files
    const uploadFile = async (file) => {
        const formData = new FormData();
        formData.append('action', `zenboards/upload_task_attachment`);
        formData.append('task_id', cardData.task_id);
        formData.append('file', file);
        formData.append('security', zenboards_nonce);

        const response = await axios.post(ajax_url, formData);
        if (response.data?.success && response?.data?.data?.file_url) {
            setUploadedPreviews(prev => [...prev, response?.data?.data?.file_url]);
        }
    };

    const taskPriority = cardData?.priority?.length > 0 ? cardData?.priority?.map(p => ({
        name: capitalizeFirstLetter(p.name),
        value: p.slug,
    })) : [];

    const onDrawerClose = () => {
        navigate(`/boards/${cardData?.board_id}`);
        setIsOpen(false);
    }

    return (
        <>
            <ZBDrawer
                size="lg"
                backdrop={false}
                open={isOpen}
                onOpenChange={() => {
                    setIsOpen(!isOpen);
                    // navigate(`/boards/${cardData?.board_id}`)
                }}
                closeOnInteractOutside={false}
                close={onDrawerClose}
                title={cardData?.title}
            >
                <Heading fontSize="24px" fontWeight="600" color="var(--zenboards-text-color)" paddingBottom={6}>
                    {__(cardData?.title, "zenboards")}
                </Heading>

                <Flex direction="column" gap={2} marginBottom={4}>
                    <Flex alignItems="center">
                        <Flex gap={2} alignItems="center" minWidth="140px">
                            {loadingIcon}
                            <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
                                {__("Status", "zenboards")}
                            </Text>
                        </Flex>

                        <Button bg="#E0E4E8" color="var(--zenboards-text-color)" padding="4px 8px" height="auto" display="flex" gap={1} alignItems="center" fontSize="12px" onClick={() => setIsOpenMoveCard(true)}>
                            {currentBoard?.columns?.find(column => column?.id === cardData?.column_id)?.title ? (
                                __(capitalizeFirstLetter(currentBoard?.columns?.find(column => column?.id === cardData?.column_id)?.title), "zenboards")
                            ) : (
                                __("Move card", "zenboards")
                            )}
                            <Icon as={IoIosArrowDown} size="sm" />
                        </Button>
                    </Flex>

                    <Flex alignItems="center">
                        <Flex gap={2} alignItems="center" minWidth="140px">
                            <LuUserRound />
                            <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
                                {__("Assign", "zenboards")}
                            </Text>
                        </Flex>

                        <AvatarGroup size="xs" stacking="last-on-top">
                            {/* Show added assignees here */}
                            {cardData?.assignee?.map((item) => (
                                <Avatar.Root size="xs" key={item.name}>
                                    <Avatar.Fallback name={item.name} />
                                    <Avatar.Image src={item?.src ? item?.src : plugin_root_url + "/assets/images/avatar_placeholder.png"} />
                                </Avatar.Root>
                            ))}
                            <Avatar.Root size="xs" onClick={() => { setOpenAddMembersFromRight(true); setOpenAddMembers(false) }} cursor="pointer">
                                <Avatar.Fallback>
                                    <Icon as={GoPlus} fontSize="20px" />
                                </Avatar.Fallback>
                            </Avatar.Root>
                        </AvatarGroup>

                        {/* <Button
                            width="calc(100% - 140px)"
                            bg="var(--zenboards-secondary-color)"
                            padding="4px"
                            justifyContent="flex-start"
                            onClick={() => { setOpenAddMembersFromRight(true); setOpenAddMembers(false) }}
                        >
                            <Box bg="var(--zenboards-border-color)" borderRadius="50%" padding={0} minWidth="30px" height="30px" alignContent="center">
                                <Icon as={IoMdAddCircle} color="var(--zenboards-text-color)" />
                            </Box>
                        </Button> */}
                    </Flex>

                    <Flex alignItems="center">
                        <Flex gap={2} alignItems="center" minWidth="140px">
                            <FaRegCalendarAlt />
                            <Text
                                fontSize="14px"
                                fontWeight="600"
                                color="var(--zenboards-text-color)"
                            >
                                {__("Date", "zenboards")}
                            </Text>
                        </Flex>

                        <Button
                            fontSize="12px"
                            fontWeight="500"
                            color="#A2ADB9"
                            bg="transparent"
                            height="auto"
                            lineHeight="16px"
                            padding="8px 4px"
                            flexGrow={1}
                            onClick={() => { setOpenAddDate(false); setOpenAddDateFromRight(true) }}
                            display="flex"
                            justifyContent="flex-start"
                        >
                            {__("Set Dates", "zenboards")}
                        </Button>
                    </Flex>

                    <Flex alignItems="center">
                        <Flex gap={2} alignItems="center" minWidth="140px">
                            <CiFlag1 />
                            <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
                                {__("Priority", "zenboards")}
                            </Text>
                        </Flex>

                        <Select
                            name="board_type"
                            options={priorityOptions}
                            placeholder={
                                <Text as="span" color="#454F59" display="flex" alignItems="center" gap="6px" fontSize="14px">
                                    <CiFlag1 /> {__('Select Priority', 'zenboards')}
                                </Text>
                            }
                            className="zenboards-select zenboards-select--width-full zenboards-select--transparent"
                            classNamePrefix="zenboards-select"
                            // components={{
                            //     Option: CustomOption,
                            //     SingleValue: CustomSingleValue,
                            //     Placeholder: PriorityPlaceholder
                            // }}
                            defaultValue={priorityOptions.find(opt => opt.value === (taskPriority.length > 0 ? taskPriority[0].value : ''))}
                            onChange={(e) => {
                                setFieldValue('priority', e.value)
                                setFieldValue('column_id', cardData?.column_id);
                                setFieldValue('task_id', cardData?.task_id);
                                handleSubmit();
                            }}
                        />
                    </Flex>

                    <Flex alignItems="center">
                        <Flex gap={2} alignItems="center" minWidth="140px">
                            <GoTag />
                            <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
                                {__("Label", "zenboards")}
                            </Text>
                        </Flex>

                        <Labels cardData={cardData} />
                    </Flex>

                    <Flex alignItems="flex-start">
                        <Flex gap={2} alignItems="center" minWidth="140px">
                            <LuPencilLine />
                            <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
                                {__("Description", "zenboards")}
                            </Text>
                        </Flex>

                        {(isEditingDesc || !cardData.description) ? (
                            <Box
                                id="dropZone"
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={(e) => {
                                    e.preventDefault();
                                    const files = Array.from(e.dataTransfer.files);
                                    files.forEach(uploadFile);
                                }}
                                onPaste={e => {
                                    const items = e.clipboardData.items;
                                    for (const item of items) {
                                        if (item.kind === 'file') {
                                            const file = item.getAsFile();
                                            if (file) uploadFile(file);
                                        }
                                    }
                                }}
                                width="100%"
                            >
                                <Textarea
                                    outline="none"
                                    border="none"
                                    padding="0"
                                    placeholder="Add more detailed description..."
                                    name='task_description'
                                    defaultValue={cardData.description}
                                    onBlur={(e) => {
                                        setFieldValue(`columns[${columnIndex}].cards[${cardIndex}].description`, e.target.value);
                                        setFieldValue('task_id', cardData.task_id);
                                        handleSubmit();
                                        setIsEditingDesc(false);
                                    }}
                                />
                            </Box>
                        ) : (
                            <>
                                <Text
                                    fontSize="14px"
                                    color="#454F59"
                                    fontWeight="400"
                                    width="100%"
                                    onClick={() => setIsEditingDesc(true)}
                                >
                                    <MentionParser htmlString={cardData?.description ?? ''} />
                                </Text>
                            </>
                        )}
                    </Flex>
                </Flex>

                <Text color="#161A1D" fontSize="14px" fontWeight="600">
                    {__("Attachments", "zenboards")}
                </Text>

                <Button onClick={() => { setOpenAttachmentModal(true) }} display="flex" gap={1} alignItems="center" borderWidth="1px" borderColor="var(--zenboards-border-color)" bg="transparent" color="var(--zenboards-font-color)" width="100%" marginTop="12px">
                    <FiUploadCloud /> {__("Upload", "zenboards")}
                </Button>

                {cardData?.attachments && cardData.attachments.length > 0 && (
                    cardData.attachments?.map((attachment, index) => {
                        const isImage = /\.(jpg|jpeg|png|gif|webp)$/i.test(attachment.file_name || attachment.file_url);
                        return (
                            <Box
                                key={index}
                                height="100px"
                                width="120px"
                                border="1px solid #E2E8F0"
                                borderRadius="8px"
                                overflow="hidden"
                                display="flex"
                                alignItems="center"
                                justifyContent="center"
                                bg="#F7FAFC"
                                mt={2}
                            >
                                {isImage ? (
                                    <Image
                                        src={attachment.file_url}
                                        alt={attachment.file_name || `Attachment ${index + 1}`}
                                        objectFit="cover"
                                    />
                                ) : (
                                    <Text fontSize="12px" p={2} textAlign="center" color="#4A5568">
                                        📄 {attachment.file_name || `File ${index + 1}`}
                                    </Text>
                                )}
                            </Box>
                        );
                    })
                )}

                {cardData?.attachments && cardData.attachments.length > 0 && (
                    <Wrap spacing="10px" mt={2}>
                        {uploadedPreviews.map((url, index) => (
                            <WrapItem key={index}>
                                <Box position="relative" width="80px" height="80px">
                                    {/* Remove button // after this ui will be updated */}
                                    <Box
                                        position="absolute"
                                        top="0"
                                        right="0"
                                        bg="blackAlpha.700"
                                        color="white"
                                        borderRadius="full"
                                        p="2px"
                                        cursor="pointer"
                                        zIndex="1"
                                        onClick={() => {
                                            const updatedPreviews = [...uploadedPreviews];
                                            updatedPreviews.splice(index, 1);
                                            setUploadedPreviews(updatedPreviews);
                                        }}
                                    >
                                        ✕
                                    </Box>
                                    {/\.(jpg|jpeg|png|gif|webp)$/i.test(url) ? (
                                        <Image
                                            src={url}
                                            alt={`uploaded-${index}`}
                                            boxSize="80px"
                                            objectFit="cover"
                                            rounded="md"
                                            border="1px solid #ccc"
                                        />
                                    ) : (
                                        <Box
                                            display="flex"
                                            flexDirection="column"
                                            alignItems="center"
                                            justifyContent="center"
                                            boxSize="80px"
                                            border="1px solid #ccc"
                                            borderRadius="md"
                                            bg="gray.100"
                                            p={2}
                                            textAlign="center"
                                        >
                                            <Box fontSize="20px">📄</Box>
                                            <Box fontSize="10px" noOfLines={2}>
                                                {uploadedPreviews[index]?.name || 'File'}
                                            </Box>
                                        </Box>
                                    )}
                                </Box>
                            </WrapItem>
                        ))}
                    </Wrap>
                )}

                <Text color="#161A1D" fontSize="14px" fontWeight="600" m="16px 0 12px 0">
                    {__("Add Checklist", "zenboards")}
                </Text>

                {!cardData?.checklist.length > 0 && (
                    <Button onClick={() => setOpenChecklistPopover(true)} display="flex" gap={1} alignItems="center" border="1px solid var(--zenboards-border-color)" bg="transparent" color="var(--zenboards-font-color)" width="100%">
                        <CiSquareCheck /> {__("Add Checklist", "zenboards")}
                    </Button>
                )}

                {cardData?.checklist.length > 0 && (
                    <Checklist
                        cardData={cardData}
                    />
                )}

                <ZBTabs
                    tabs={tabsData}
                    defaultValue="all"
                    onValueChange={({ value }) => setTabValue(value)}
                />

                {(isOpenAddMembers || isOpenAddMembersFromRight) && (
                    <SelectAndAddMembers
                        members={filteredMembers}
                        setSearchQuery={setSearchQuery}
                        assignees={cardData?.assignee}
                        setIsOpen={isOpenAddMembers ? setOpenAddMembers : setOpenAddMembersFromRight}
                        suffix={isOpenAddMembers ? 'task-modal' : 'task-modal-right'}
                        addAction={handleAddMember}
                        removeAction={handleRemoveMember}
                    />
                )}

                {isOpenMoveCard && <MoveCardDropdown
                    currentBoard={currentBoard}
                    setIsOpen={setIsOpenMoveCard}
                    allBoards={boards?.data}
                    cardData={cardData}
                />}

                {(isOpenAddDate || isOpenAddDateFromRight) && (
                    <CustomDateDropdown
                        setIsOpen={isOpenAddDate ? setOpenAddDate : setOpenAddDateFromRight}
                        columnIndex={columnIndex}
                        cardIndex={cardIndex}
                        cardData={cardData}
                    />
                )}

                {/* checklist pop over */}
                <CheckListPopover
                    isOpen={isOpenChecklistPopover}
                    onClose={() => setOpenChecklistPopover(false)}
                    cardData={cardData}
                />

                {/* Attachments Modal */}
                <AttachmentsModal
                    isOpen={openAttachmentModal}
                    onClose={() => setOpenAttachmentModal(false)}
                    onFileUpload={uploadFile}
                />
            </ZBDrawer>
        </>
    );
};

export default TaskModal;
