import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Text, Icon, Drawer, AvatarGroup, Avatar, Table, Editable, } from '@chakra-ui/react';
import Select from 'react-select';
import MentionParser from '@ZBComponents/Mention/MentionParser';
import { moveCard, } from '@ZBRedux/slices/BoardSlice/cards/cards';
import { capitalizeFirstLetter, plugin_root_url, } from '@ZBUtils/helper';
import { RiArrowDownSLine, RiCloseLargeLine } from 'react-icons/ri';
import { GoPlus } from 'react-icons/go';
import { LuFlag, LuPencilLine, LuTag } from 'react-icons/lu';
import ZBTabs from '@ZBComponents/Chakra/Tabs';
import { FaRegCalendarAlt, FaRegFileAlt, FaRegUser } from 'react-icons/fa';
import { IoIosCheckboxOutline, IoMdCloseCircle } from 'react-icons/io';
import { CustomOption, CustomSingleValue, PriorityPlaceholder } from '@ZBComponents/ZenSelect';
import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers';
import { MdPersonAddAlt1 } from 'react-icons/md';
import ResizeAbleTextArea from '@ZBComponents/ResizeAbleTextArea';
import { removeMemberFromCard } from '@ZBRedux/slices/BoardSlice/cardMember/cardMember';
import ZenBoardsTooltip from '@ZBComponents/ZenBoardsTooltip';
import AttachmentViewer from '@ZBComponents/AttachmentViewer';
import CheckListPopover from '../../Checklist/CheckListPopover';
import { loadingIcon } from '../../../../../../../../assets/icons';
import Labels from '../../Labels';
import CustomDateDropdown from '../../CustomDateSelector';

const Full = ({ tabsData, stageOptions, currentBoard, dispatch, cardData, values, isEditingDesc, isOpenChecklistPopover, setOpenChecklistPopover, priorityOptions, currentColumn, hasAssignees, uploadedPreviews, setIsEditingDesc, setFieldValue, setCardStagePosition, disableAssigneeEdit, cardStagePosition, formatForEdit, uploadFile, handleResize }) => {
    const [isOpenAddDate, setOpenAddDate] = useState(false);
    const [isOpenAddDateFromRight, setOpenAddDateFromRight] = useState(false);
    return (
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
            overflowX="hidden"
        >
            <Flex alignItems="flex-start" justifyContent="space-between" gap={6} width="100%" height="calc(100vh - 79px)">
                <Box width="calc(65% - 12px)">
                    <Editable.Root
                        fontSize="24px"
                        fontWeight="600"
                        color="var(--zenboards-font-black)"
                        p="24px 0"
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

                    <Flex alignItems="flex-start" gap={6} flexWrap="wrap" width="100%">
                        <Flex direction="column" gap="8px" width="calc(50% - 12px)">
                            <Flex alignItems="center">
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

                            <Flex alignItems="center">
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

                            <Flex alignItems="center">
                                <Flex gap={2} alignItems="center" minW="140px">
                                    <Icon as={FaRegCalendarAlt} boxSize="16px" />
                                    <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">
                                        {__("Date", "zenboards")}
                                    </Text>
                                </Flex>

                                <Text color="#586774" fontSize="12px" lineHeight="16px" fontWeight="500" cursor="pointer" p="8px 4px"
                                    onClick={() => { setOpenAddDate(false); setOpenAddDateFromRight(true) }}
                                >
                                    {cardData?.due_date ? cardData?.due_date : __("Set Dates", "zenboards")}
                                </Text>
                            </Flex>
                        </Flex>

                        <Flex direction="column" gap="8px" width="calc(50% - 12px)">
                            <Flex alignItems="center" mb={1}>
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

                            <Flex alignItems="flex-start">
                                <Flex gap={2} alignItems="center" minW="140px">
                                    <Icon as={LuTag} boxSize="16px" />
                                    <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-black)">
                                        {__('Label', 'zenboards')}
                                    </Text>
                                </Flex>

                                <Labels cardData={cardData} />
                            </Flex>
                        </Flex>
                    </Flex>

                    {(isOpenAddDate || isOpenAddDateFromRight) && (
                        <CustomDateDropdown
                            setIsOpen={isOpenAddDate ? setOpenAddDate : setOpenAddDateFromRight}
                            cardData={cardData}
                            top={'13%'}
                            left={'34%'}
                            dropDownType={'drawerView'}
                        />
                    )}

                    {/* DESCRIPTION */}
                    <Flex alignItems={"flex-start"} m="8px 0">
                        <Flex gap={2} alignItems="center" minW="140px">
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
                                    <Text color="#586774" fontSize="12px" lineHeight="16px" fontWeight="500" cursor="pointer" p={1}>Add description...</Text>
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
                </Box>

                <Box width="calc(35% - 12px)" bg="var(--zenboards-secondary-color)" pb="16px" borderLeft="1px solid var(--zenboards-border-color)" height="100%">
                    <Text fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)" bg="#fff" p="16px">
                        {__('Comments and activity', 'zenboards')}
                    </Text>
                    <Box p="0 16px">
                        <ZBTabs
                            tabs={tabsData}
                            defaultValue="all"
                        />
                    </Box>
                </Box>
            </Flex>
        </Drawer.Body>
    );
};

export default Full;
