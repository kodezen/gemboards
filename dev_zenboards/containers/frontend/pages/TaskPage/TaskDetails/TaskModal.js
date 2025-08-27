import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Image, Text, Textarea, Wrap, WrapItem, Drawer, Portal, CloseButton, } from '@chakra-ui/react';
import RightActions from './RightActions';
import AvatarGroupList from '@ZComponents/AvatarGroup';
import { ajax_url, capitalizeFirstLetter, current_user_id, formatDateTimeRange, zenboards_nonce } from '@ZUtils/helper';
import Tab from '@ZComponents/Tab';
import RenderTabContent from './RenderTabContent';
import { areAllKeysFilled } from '../helper';
import { useFormikContext } from 'formik';
import CustomDateDropdown from './CustomDateSelector';
import { useDispatch, useSelector } from 'react-redux';
import SelectAndAddMembers from '@ZComponents/SelectAndAddMembers';
import { addMemberToCard, removeMemberFromCard } from '@ZRedux/slices/BoardSlice/cardMember/cardMember';
import MoveCardDropdown from './MoveCardDropdown';
import axios from 'axios';
import AttachmentsModal from './AttachmentsModal';
import Select from 'react-select';
import Labels from './Labels';
import Checklist from './Checklist';
import CheckListPopover from './Checklist/CheckListPopover';
//icons
import { LuUserRoundMinus, LuUserPlus, LuServer, LuText, LuEye } from "react-icons/lu";
import { BsListTask } from "react-icons/bs";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FiLink } from "react-icons/fi";
import { GoPlus } from "react-icons/go";

import './styles.scss';

const priorityOptions = [
    { value: 'low', label: __('Low', 'zenboards') },
    { value: 'medium', label: __('Medium', 'zenboards') },
    { value: 'high', label: __('High', 'zenboards') },
];

const TaskModal = ({
    isOpen,
    setIsOpen,
    card: cardData,
    cardIndex,
    columnIndex
}) => {
    const boards = useSelector((state) => state.boards);
    const { setFieldValue, values, handleSubmit } = useFormikContext();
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

    const taskPriority = cardData?.priority?.length > 0 ? cardData?.priority.map(p => ({
        name: capitalizeFirstLetter(p.name),
        value: p.slug,
    })) : [];

    const sizeIcons = {
        lg: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="6" height="16" rx="1" fill="currentColor" />
            </svg>
        ),
        xl: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="10" height="16" rx="1" fill="currentColor" />
            </svg>
        ),
        full: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="16" height="16" rx="1" fill="currentColor" />
            </svg>
        ),
    };

    const [drawerSize, setDrawerSize] = useState("lg");

    const toggleDrawerSize = () => {
        setDrawerSize((prevSize) =>
            prevSize === "lg" ? "xl" :
                prevSize === "xl" ? "full" :
                    "lg"
        );
    };

    return (
        <Drawer.Root size={drawerSize} open={isOpen} onOpenChange={setIsOpen}>
            <Portal>
                {/* <Drawer.Backdrop /> */}
                <Drawer.Positioner>
                    <Drawer.Content>
                        <Drawer.Header>
                            <Drawer.Title>{cardData.title}</Drawer.Title>

                            <Button size="xs" ml={4} onClick={toggleDrawerSize} variant="plain" borderWidth="1px" borderColor="var(--zenboards-border-color)" marginLeft="12px">
                                {sizeIcons[drawerSize]}
                            </Button>
                        </Drawer.Header>

                        <Drawer.Body>
                            <Flex
                                gap="24px"
                                padding="0 24px 24px 24px"
                                alignItems="start"
                                width="100%"
                            >
                                <Flex
                                    flexDirection="column"
                                    gap="24px"
                                    width="900px"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {/* Render left content */}

                                    {/* Section 1 */}
                                    <Flex
                                        gap="24px"
                                        alignItems="start"
                                        justifyContent="space-between"
                                    >
                                        <Flex
                                            flexDirection="column"
                                            gap="8px"
                                            alignItems="start"
                                        >
                                            <Text
                                                color="#161A1D"
                                                fontSize="14px"
                                                fontWeight="600"
                                            >
                                                {__("Members", "zenboards")}
                                            </Text>
                                            {cardData?.assignee?.length > 0 ? (
                                                <AvatarGroupList avatars={cardData?.assignee} onClick={() => { setOpenAddMembers(true); setOpenAddMembersFromRight(false) }} isAssignable={true} />
                                            ) : (
                                                <Button
                                                    onClick={() => { setOpenAddMembers(true); setOpenAddMembersFromRight(false) }}
                                                    variant="solid"
                                                    bg="var(--zenboards-primary-color)"
                                                    size="xs"
                                                    color="#FFF"
                                                ><GoPlus /> {__("Add", "zenboards")}</Button>
                                            )}
                                        </Flex>


                                        <Labels cardData={cardData} />

                                        <Flex flexDirection="column" gap="8px" alignItems="start">
                                            <Text
                                                color="#161A1D"
                                                fontSize="14px"
                                                fontWeight="600"
                                            >
                                                {__("Priority", "zenboards")}
                                            </Text>
                                            <Select
                                                name="board_type"
                                                options={priorityOptions}
                                                placeholder={__('Priority', 'zenboards')}
                                                className="zenboards-select zenboards-select--width-full"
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

                                        {/* <Flex
                                            flexDirection="column"
                                            gap="8px"
                                            alignItems="start"
                                        >
                                            <Text
                                                color="#161A1D"
                                                fontSize="14px"
                                                fontWeight="600"
                                            >
                                                {__("Notification", "zenboards")}
                                            </Text>
                                            <Button
                                                bg="#E0E4E8"
                                                borderRadius="4px"
                                                display="flex"
                                                alignItems="center"
                                                gap="8px"
                                                color="#000000"
                                            >
                                                <LuEye />
                                                <Text
                                                    color="#454F59"
                                                    fontSize="14px"
                                                    fontWeight="600"
                                                >
                                                    {__("Watching", "zenboards")}
                                                </Text>
                                            </Button>
                                        </Flex> */}
                                    </Flex>

                                    {/* Section 2 */}
                                    <Flex flexDirection="column" gap="8px">
                                        <Text color="#161A1D" fontSize="14px" fontWeight="600">
                                            {__("Date", "zenboards")}
                                        </Text>
                                        {!areAllKeysFilled(cardData?.date_time) ? (
                                            <Button
                                                onClick={() => { setOpenAddDate(true); setOpenAddDateFromRight(false) }}
                                                variant="subtle"
                                                width="fit-content"
                                                size="xs"
                                            ><FaRegCalendarAlt /> {__("Set Date", "zenboards")}</Button>
                                        ) : (
                                            <Box display="flex" alignItems="center" gap="8px" padding="4px 14px" bg="#E0E4E8" borderRadius="4px" width="fit-content">
                                                {areAllKeysFilled(cardData?.date_time) && (
                                                    <>
                                                        <FaRegCalendarAlt />
                                                        <Text color="#161A1D" fontSize="14px" fontWeight="600">
                                                            {__(formatDateTimeRange(cardData?.date_time ?? null), "zenboards")}
                                                        </Text>
                                                    </>
                                                )}
                                            </Box>
                                        )}
                                    </Flex>

                                    {/* Section 3 */}
                                    <Flex flexDirection="column" gap="8px">
                                        <Flex alignItems="center" justifyContent="space-between">
                                            <Flex gap="8px" alignItems="center">
                                                <LuText />
                                                <Text color="#161A1D" fontSize="14px" fontWeight="600">
                                                    {__("Description", "zenboards")}
                                                </Text>
                                            </Flex>
                                            {(!isEditingDesc && cardData.description) && <Button boxShadow="0px 0px 0px 1px var(--gray-muted, #CBD1D7) inset" borderRadius="4px" color="#454F59" bg="#F1F2F4" onClick={() => setIsEditingDesc(true)}>{__("Edit", "zenboards")}</Button>}
                                            {(isEditingDesc || !cardData.description) && <Button borderRadius="4px" color="#FFFFFF" bg="var(--zenboards-primary-color)" onClick={() => { setIsEditingDesc(false); handleSubmit(); }}>{__("Save", "zenboards")}</Button>}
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
                                            >
                                                <Textarea
                                                    placeholder="Add more detailed description..."
                                                    name='task_description'
                                                    defaultValue={cardData.description}
                                                    onChange={(e) => {
                                                        setFieldValue(`columns[${columnIndex}].cards[${cardIndex}].description`, e.target.value);
                                                        setFieldValue('task_id', cardData.task_id);
                                                    }}
                                                />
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
                                                    {__(cardData?.description ?? '', "zenboards")}
                                                </Text>
                                            </>
                                        )}

                                        {/* Attachments*/}
                                        <Box>
                                            <Text color="#161A1D" fontSize="14px" fontWeight="600">
                                                {__("Attachments", "zenboards")}
                                            </Text>
                                            {/* after figma it will be updated just set as description previews */}
                                            {/* <Wrap spacing="10px" mt={2}>
                                                    {uploadedPreviews.map((url, index) => (
                                                        <WrapItem key={index}>
                                                            <Image
                                                                src={url}
                                                                alt={`uploaded-${index}`}
                                                                boxSize="80px"
                                                                objectFit="cover"
                                                                rounded="md"
                                                                border="1px solid #ccc"
                                                            />
                                                        </WrapItem>
                                                    ))}
                                                </Wrap> */}
                                            {cardData?.attachments && cardData.attachments.length > 0 && (
                                                cardData.attachments.map((attachment, index) => {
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
                                            <AttachmentsModal
                                                isOpen={openAttachmentModal}
                                                onClose={() => setOpenAttachmentModal(false)}
                                                onFileUpload={uploadFile}
                                            />
                                        </Box>
                                    </Flex>
                                    {/* check lists */}
                                    <Checklist
                                        cardData={cardData}
                                    // addMember={}
                                    />
                                    {/* Section 4 */}
                                    <Tab
                                        tabs={tabsData}
                                        defaultValue="all"
                                        tabValue={tabValue}
                                        onValueChange={({ value }) => setTabValue(value)}
                                        tabContentStyles={{ minH: "244px", p: "0 16px" }}
                                    />
                                </Flex>

                                <Flex flexDirection="column" gap="12px" width="200px" position="relative">
                                    {/* Render right content */}
                                    <RightActions
                                        items={[
                                            ...(isCurrentUserInThisTask
                                                ? [{
                                                    icon: <LuUserRoundMinus />,
                                                    label: __("Leave", "zenboards"),
                                                    action: () => handleRemoveMember({ id: parseInt(current_user_id) }),
                                                }]
                                                : []),
                                            {
                                                icon: <LuUserPlus />,
                                                label: __("Add Members", "zenboards"),
                                                action: () => { setOpenAddMembersFromRight(true); setOpenAddMembers(false) },
                                            },
                                            {
                                                icon: <FaRegCalendarAlt />,
                                                label: __("Set Date", "zenboards"),
                                                action: () => { setOpenAddDate(false); setOpenAddDateFromRight(true) },
                                            },
                                            {
                                                icon: <FiLink />,
                                                label: __("Attachment", "zenboards"),
                                                action: () => { setOpenAttachmentModal(true) }, // @todo: open modal to upload attachment
                                            },
                                            {
                                                icon: <BsListTask />,
                                                label: __("Checklist", "zenboards"),
                                                action: () => { setOpenChecklistPopover(true) },
                                            },
                                            // {
                                            //     icon: <ServerIcon />,
                                            //     label: __("Custom Fields", "zenboards"),
                                            //     action: () => { },
                                            // },
                                            {
                                                icon: <LuServer />,
                                                label: __("Custom Fields", "zenboards"),
                                                action: () => { },
                                            },
                                            {
                                                icon: <LuUserRoundMinus />,
                                                label: __("Move Card", "zenboards"),
                                                action: () => { setIsOpenMoveCard(true); },
                                            },
                                        ]}
                                    />

                                    {isOpenMoveCard && <MoveCardDropdown
                                        currentBoard={currentBoard}
                                        setIsOpen={setIsOpenMoveCard}
                                        allBoards={boards?.data}
                                        cardData={cardData}
                                    />}

                                </Flex>

                            </Flex>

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
                        </Drawer.Body>

                        <Drawer.CloseTrigger asChild>
                            <CloseButton onClick={() => setIsOpen(false)} size="sm" position="absolute" top="4" right="4" />
                        </Drawer.CloseTrigger>
                    </Drawer.Content>
                </Drawer.Positioner>
            </Portal>
        </Drawer.Root>
    );
};

export default TaskModal;
