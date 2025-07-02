import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import Modal from '@ZComponents/Modal/Modal';
import { Avatar, Box, Button, Flex, Input, Text, Textarea } from '@chakra-ui/react';
import RightActions from './RightActions';
import { CalenderIcon, EyeIcon, LeftBarIcon, LinkIcon, MenuIcon, ServerIcon, UserRoundMinus, UserRoundPlus } from '../../../../../../assets/StaticIcons';
import AvatarGroupList from '@ZComponents/AvatarGroup';
import { current_user_id, formatDateTimeRange } from '@ZUtils/helper';
import Tab from '@ZComponents/Tab';
import RenderTabContent from './RenderTabContent';
import { areAllKeysFilled } from '../helper';
import { useFormikContext } from 'formik';
import CustomDateDropdown from './CustomDateSelector';
import { useDispatch, useSelector } from 'react-redux';
import SelectAndAddMembers from '@ZComponents/SelectAndAddMembers';
import { addMemberToCard, removeMemberFromCard } from '@ZRedux/slices/BoardSlice/cardMember/cardMember';

const TaskModal = ({
    isOpen,
    setIsOpen,
    card: cardData,
    cardIndex,
    columnIndex
}) => {
    const boards = useSelector((state) => state.boards);
    const { setFieldValue, values, handleSubmit } = useFormikContext();
    const [isEditingDesc, setIsEditingDesc] = useState(false);
    const [tabValue, setTabValue] = useState('all');
    const [isOpenAddMembers, setOpenAddMembers] = useState(false);
    const [isOpenAddMembersFromRight, setOpenAddMembersFromRight] = useState(false);
    const [isOpenAddDate, setOpenAddDate] = useState(false);
    const [isOpenAddDateFromRight, setOpenAddDateFromRight] = useState(false);
    const [searchQuery, setSearchQuery] = useState(false);
    const [filteredMembers, setFilteredMembers] = useState([]);

    const dispatch = useDispatch();

    const currentBoardMembers = boards?.data.find((item) => parseInt(item.board_id) === cardData?.board_id)?.board_assignee;

    const tabsData = [
        {
            label: __("All", "zenboards"),
            value: "all",
            content: <RenderTabContent data={[...cardData?.comments ?? [], ...cardData?.activity ?? []]} isComment={false} isActivity={false} />
        },
        {
            label: __("Comments", "zenboards"),
            value: "comments",
            content: <RenderTabContent data={cardData?.comments ?? []} isComment={true} />
        },
        {
            label: __("Activity", "zenboards"),
            value: "activity",
            content: <RenderTabContent data={cardData?.activity ?? []} isActivity={true} />
        },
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

    return (
        <Modal
            isOpen={isOpen}
            onClose={() => {
                setIsOpen(false);
                setOpenAddMembers(false);
            }}
            title={__(cardData.title, "zenboards")}
            size='md'
        >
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
                        alignItems="center"
                        justifyContent="start"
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
                                <AvatarGroupList avatars={cardData?.assignee} onClick={() => { setOpenAddMembers(true); setOpenAddMembersFromRight(false) }} isAssignable={true}/>
                            ) : (
                                <Button
                                    onClick={() => { setOpenAddMembers(true); setOpenAddMembersFromRight(false) }}
                                    variant="solid"
                                    bg="var(--zenboards-primary-color)"
                                    size="xs"
                                    color="#FFF"
                                >{__("+ Add", "zenboards")}</Button>
                            )}
                        </Flex>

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
                                {__("Notification", "zenboards")}
                            </Text>
                            <Button
                                bg="#E0E4E8"
                                borderRadius="4px"
                                display="flex"
                                alignItems="center"
                                gap="8px"
                            >
                                <EyeIcon />
                                <Text
                                    color="#454F59"
                                    fontSize="14px"
                                    fontWeight="600"
                                >
                                    {__("Watching", "zenboards")}
                                </Text>
                            </Button>
                        </Flex>
                    </Flex>

                    {/* Section 2 */}
                    <Flex
                        flexDirection="column"
                        gap="8px"
                    >
                        <Text
                            color="#161A1D"
                            fontSize="14px"
                            fontWeight="600"
                        >
                            {__("Date", "zenboards")}
                        </Text>
                        {!areAllKeysFilled(cardData?.date_time) ? (
                            <Button
                                onClick={() => { setOpenAddDate(true); setOpenAddDateFromRight(false) }}
                                variant="subtle"
                                width="fit-content"
                                size="xs"
                            >{__("+ Set Date", "zenboards")}</Button>
                        ) : (
                            <Box
                                display="flex"
                                alignItems="center"
                                gap="8px"
                                padding="4px 14px"
                                bg="#E0E4E8"
                                borderRadius="4px"
                                width="fit-content"
                            >
                                {areAllKeysFilled(cardData?.date_time) && (
                                    <>
                                        <CalenderIcon />
                                        <Text
                                            color="#161A1D"
                                            fontSize="14px"
                                            fontWeight="600"
                                        >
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
                                <LeftBarIcon />
                                <Text
                                    color="#161A1D"
                                    fontSize="14px"
                                    fontWeight="600"
                                >
                                    {__("Description", "zenboards")}
                                </Text>
                            </Flex>
                            {(!isEditingDesc && cardData.description) && <Button boxShadow="0px 0px 0px 1px var(--gray-muted, #CBD1D7) inset" borderRadius="4px" color="#454F59" bg="#F1F2F4" onClick={() => setIsEditingDesc(true)}>{__("Edit", "zenboards")}</Button>}
                            {(isEditingDesc || !cardData.description) && <Button borderRadius="4px" color="#FFFFFF" bg="var(--zenboards-primary-color)" onClick={() => { setIsEditingDesc(false); handleSubmit(); }}>{__("Save", "zenboards")}</Button>}
                        </Flex>
                        {(isEditingDesc || !cardData.description) ? (
                            <Textarea
                                placeholder="Add more detailed description..."
                                name='task_description'
                                defaultValue={cardData.description}
                                onChange={(e) => {
                                    setFieldValue(`columns[${columnIndex}].cards[${cardIndex}].description`, e.target.value);
                                    setFieldValue('task_id', cardData.task_id);
                                }}
                            />
                        ) : (
                            <Text fontSize="14px" color="#454F59" fontWeight="400" width="100%">
                                {__(cardData?.description ?? '', "zenboards")}
                            </Text>)}
                    </Flex>

                    {/* Section 4 */}
                    <Tab
                        tabs={tabsData}
                        defaultValue="all"
                        tabValue={tabValue}
                        onValueChange={({ value }) => setTabValue(value)}
                    />
                </Flex>

                <Flex
                    flexDirection="column"
                    gap="12px"
                    width="200px"
                >
                    {/* Render right content */}
                    <RightActions
                        items={[
                            ...(isCurrentUserInThisTask
                                ? [{
                                    icon: <UserRoundMinus />,
                                    label: __("Leave", "zenboards"),
                                    action: () => handleRemoveMember({ id: parseInt(current_user_id) }),
                                }]
                                : []),
                            {
                                icon: <UserRoundPlus />,
                                label: __("Add Members", "zenboards"),
                                action: () => { setOpenAddMembersFromRight(true); setOpenAddMembers(false) },
                            },
                            {
                                icon: <CalenderIcon />,
                                label: __("Set Date", "zenboards"),
                                action: () => { setOpenAddDate(false); setOpenAddDateFromRight(true) },
                            },
                            {
                                icon: <LinkIcon />,
                                label: __("Attachment", "zenboards"),
                                action: () => { }, // @todo: open modal to upload attachment
                            },
                            {
                                icon: <MenuIcon />,
                                label: __("Checklist", "zenboards"),
                                action: () => { },
                            },
                            {
                                icon: <ServerIcon />,
                                label: __("Custom Fields", "zenboards"),
                                action: () => { },
                            },
                            {
                                icon: <UserRoundMinus />,
                                label: __("Move Card", "zenboards"),
                                action: () => { },
                            },
                        ]}
                    />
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

        </Modal>
    );
};

export default TaskModal;