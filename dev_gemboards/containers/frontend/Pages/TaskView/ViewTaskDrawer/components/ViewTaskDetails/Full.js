import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Button, Flex, Text, Icon, Drawer, AvatarGroup, Avatar, Editable, } from '@chakra-ui/react';
import Select from 'react-select';
import MentionParser from '@GemBoardsComponents/Mention/MentionParser';
import { plugin_root_url } from '@GemBoardsUtils/helper';
import { RiCloseLargeLine } from 'react-icons/ri';
import { GoPlus } from 'react-icons/go';
import { IoIosCheckboxOutline } from 'react-icons/io';
import SelectAndAddMembers from '@GemBoardsComponents/SelectAndAddMembers';
import { removeMemberFromCard } from '@GemBoardsRedux/slices/BoardSlice/cardMember/cardMember';
import Checklist from '../../Checklist';
import CardDate from '../cardDate';
import { loadingIcon } from '../../../../../../../../assets/icons';
import Labels from '../../Labels';
import CommentsAndActivity from '../CommentsAndActivity/CommentsAndActivity';
import CardStage from '../cardStage';
import { useFormikContext } from 'formik';
import { useDispatch } from 'react-redux';
import { add, editPen, flag, user } from '../../../../../../../../assets/staticIcons';
import { fontBold } from '../../../../../../../../assets/scss/chakra';
import PostTextWithMention from '@GemBoardsComponents/PostTextWithMention';
import SprintPoint from '../SprintPoint';

const Full = (props) => {
    const { currentBoard, cardData, isBacklog, isEditingDesc, isOpenChecklistPopover, setOpenChecklistPopover, priorityOptions, setIsEditingDesc, disableAssigneeEdit, formatForEdit, uploadFile, resizeCard, hasAssignees, setColumns, handleResize } = props;
    const { values, setFieldValue } = useFormikContext();
    const dispatch = useDispatch();

    return (
        <Drawer.Body
            overflow="hidden"
            bg="var(--gemboards-secondary-color)"
            className="gemboards-view-card__body"
            p="0"
        >
            <Flex alignItems="flex-start" justifyContent="space-between" width="100%" bg="#fff" p="0 0px 24px 24px">
                <Box width="calc(65% - 0px)"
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
                    height="calc(100vh - 79px)"
                    bg="#FFF"
                    p="0 24px 0 0"
                    borderRight="1px solid var(--gemboards-border-color)"
                >
                    <Editable.Root
                        fontSize="24px"
                        fontWeight="600"
                        color="var(--gemboards-font-black)"
                        p="24px 0"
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

                    <Flex alignItems="flex-start" gap={6} flexWrap="wrap" width="100%">
                        <Flex direction="column" gap="8px" width="calc(50% - 12px)">
                            <Flex alignItems="center">
                                <Flex gap={2} alignItems="center" minW="140px">
                                    <Icon boxSize="16px">{loadingIcon}</Icon>
                                    <Text {...fontBold}>
                                        {__('Stage', 'gemboards')}
                                    </Text>
                                </Flex>

                                <CardStage
                                    cardData={cardData}
                                    currentBoard={currentBoard}
                                    isBacklog={isBacklog}
                                />
                            </Flex>

                            <Flex alignItems="center">
                                <Flex gap={2} alignItems="center" minW="140px">
                                    <Icon boxSize="16px">{user}</Icon>
                                    <Text {...fontBold}>
                                        {__('Assignee', 'gemboards')}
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
                                                            className="gemboards-avatar"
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
                                                                    border={'1px solid var(--gemboards-border-color)'}
                                                                    className='gemboards-avatar-btn'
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
                                            ) : <Text bg="var(--gemboards-border-color)" p="5px" borderRadius="999px" cursor="pointer">{add}</Text>}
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
                                    projectID={currentBoard.project_id}
                                />
                            </Flex>
                        </Flex>

                        <Flex direction="column" gap="8px" width="calc(50% - 12px)">
                            {/* PRIORITY */}
                            <Flex alignItems="center" p="6px 0">
                                <Flex gap={2} alignItems="center" minW="140px">
                                    <Icon boxSize="16px">{flag}</Icon>
                                    <Text {...fontBold}>
                                        {__('Priority', 'gemboards')}
                                    </Text>
                                </Flex>

                                <Select
                                    name="priority"
                                    options={priorityOptions}
                                    placeholder={
                                        <Text color="#586774" {...fontBold} cursor="pointer">{__('Select Priority', 'gemboards')}</Text>
                                    }
                                    classNamePrefix="gemboards-select"
                                    className="gemboards-select gemboards-select--task-view-priority"
                                    value={
                                        priorityOptions.find(
                                            opt =>
                                                opt.value === values?.priority?.slug ||
                                                opt.value === values?.priority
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

                            <CardDate cardData={cardData} top="23%" left="calc(41% - 12px)" />
                        </Flex>
                    </Flex>

                    <Flex alignItems="flex-start" gap={6} flexWrap="wrap" width="100%" mt="4px">
                        <Flex direction="column" gap="8px" width="calc(50% - 12px)">
                            {/* LABELS */}
                            <Labels cardData={cardData} top='248px' left='166px' mt="4px" />
                        </Flex>

                        {/* POINT */}
                        {currentBoard?.board_type === "scrum" ? <SprintPoint cardData={cardData} setColumns={setColumns} /> : null}
                    </Flex>

                    {/* DESCRIPTION */}
                    <Flex alignItems={"flex-start"} direction={isEditingDesc || values?.description ? "column" : "row"} gap={isEditingDesc || values?.description ? "16px" : "0"} p="6px 0" mt="4px">
                        <Flex gap={2} alignItems="center" minWidth="140px">
                            <Icon boxSize="16px">{editPen}</Icon>
                            <Text {...fontBold}>
                                {__("Description", "gemboards")}
                            </Text>
                        </Flex>

                        {isEditingDesc ? (
                            <PostTextWithMention
                                showToolbar={true}
                                value={formatForEdit(values?.description)}
                                onChangeHandler={(value) => {
                                    const val = value;
                                    const htmlValue = val.replace(/\n/g, "<br>");
                                    setFieldValue('description', htmlValue);
                                }}
                                onBlur={() => {
                                    setIsEditingDesc(false);
                                }}
                                placeholder={__('Add a description...', 'gemboards')}
                                maxHeight="240px"
                                minHeight="160px"
                                size="xs"
                                autoFocus
                                border="none"
                                padding="8px"
                                fontSize="14px"
                                fontWeight="400"
                                lineHeight="20px"
                                style={{ caretColor: 'var(--gemboards-primary-color)', outlineColor: 'transparent', width: '100%', }}
                                marginBottom='0'
                            />
                        ) : (
                            <Box onClick={() => setIsEditingDesc(true)} cursor="text" flex="1" width="100%">
                                {values?.description ? (
                                    <MentionParser
                                        htmlString={values?.description}
                                        color="var(--gemboards-font-black)"
                                        fontSize="14px"
                                        fontWeight="400"
                                        lineHeight="20px"
                                        padding="8px"
                                        bg="var(--gemboards-secondary-color)"
                                        wordBreak="break-all"
                                        isShowMoreOption={false}
                                        width="100%"
                                    />
                                ) : (
                                    <Text onClick={() => setIsEditingDesc(true)} color="#586774" {...fontBold} cursor="pointer">Add description...</Text>
                                )}
                            </Box>
                        )}
                    </Flex>

                    <Flex gap={2} padding="16px 0">
                        <Button onClick={() => document.getElementById('fileInput').click()} display="flex" gap={1} alignItems="center" border="1px solid var(--gemboards-border-color)" bg="transparent" color="#454F59">
                            <GoPlus /> {__("Attachments", "gemboards")}
                        </Button>

                        <Button onClick={() => setOpenChecklistPopover(true)} display="flex" gap={1} alignItems="center" border="1px solid var(--gemboards-border-color)" bg="transparent" color="#454F59">
                            <IoIosCheckboxOutline /> {__("Checklist", "gemboards")}
                        </Button>
                    </Flex>

                    {/* Attachments */}
                    {values?.attachments?.length > 0 && (
                        <Flex padding="16px 0" direction="column">
                            <Flex alignItems="center" justifyContent="space-between" mb={4}>
                                <Text fontSize="16px" fontWeight="500" lineHeight="24px">
                                    {__("Attachments", "gemboards")}
                                </Text>

                                <GemBoardsTooltip content={__("Upload attachments", "gemboards")} position="left">
                                    <Button
                                        onClick={() => document.getElementById('fileInput').click()}
                                        size="xs"
                                        bg="transparent"
                                        color="var(--gemboards-font-black)"
                                        height="auto"
                                        minWidth="auto"
                                        padding="8px"
                                        border="1px solid var(--gemboards-border-color)"
                                    >
                                        <GoPlus />
                                    </Button>
                                </GemBoardsTooltip>
                            </Flex>

                            {values?.attachments.length > 0 && (
                                <Flex wrap="wrap" gap="8px">
                                    {values?.attachments.map((item, i) => (
                                        <AttachmentViewer
                                            key={i}
                                            attachment={item}
                                            onRemove={(attachmentID) => {
                                                const payload = {
                                                    ...cardData,
                                                    attachments: cardData.attachments.filter(item => Number(item.id) !== Number(attachmentID)),
                                                }
                                                // todo: need api for removing attachments
                                                // dispatch(updateCard(payload))
                                                // dispatch(updateCardAttachment(payload))
                                            }}
                                        />
                                    ))}
                                </Flex>
                            )}
                        </Flex>
                    )}

                    {/* Checklist */}
                    <Checklist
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

                <CommentsAndActivity cardData={cardData} resizeCard={resizeCard} />
            </Flex>
        </Drawer.Body>
    );
};

export default Full;
