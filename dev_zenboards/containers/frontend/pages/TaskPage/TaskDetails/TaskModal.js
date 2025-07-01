import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import Modal from '@ZComponents/Modal/Modal';
import { Avatar, Box, Button, Flex, Input, Text, Textarea } from '@chakra-ui/react';
import RightActions from './RightActions';
import { CalenderIcon, EyeIcon, LeftBarIcon, LinkIcon, MenuIcon, ServerIcon, UserRoundMinus } from '../../../../../../assets/StaticIcons';
import AvatarGroupList from '@ZComponents/AvatarGroup';
import { formatDateTimeRange } from '@ZUtils/helper';
import Tab from '@ZComponents/Tab';
import RenderTabContent from './RenderTabContent';
import { areAllKeysFilled } from '../helper';
import { useFormikContext } from 'formik';
import CustomDateDropdown from './CustomDateSelector';
import { useDispatch, useSelector } from 'react-redux';
import SelectAndAddMembers from '@ZComponents/SelectAndAddMembers';
import { addMemberToCard, removeMemberFromCard } from '@ZRedux/slices/BoardSlice/cardMember/cardMember';

// const cardData = {
//     id: 1,
//     title: "Task title",
//     description: "The teacher jumps the ball randomly. The man draws a poem loudly. The cat draws the game silently. A dog plays a book happily. A woman runs a poem angrily. The teacher runs the ball boldly. A woman jumps the game randomly. The man sings a book silently.",
//     date_time: {
//         startDate: "2021-01-02",
//         endDate: "2021-01-08",
//         time: "22:40",
//     },
//     assignee: [
//         {
//             id: 1,
//             name: "John Doe",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd"
//         },
//         {
//             id: 2,
//             name: "John Doe",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd"
//         },
//         {
//             id: 3,
//             name: "John Doe",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd"
//         },
//         {
//             id: 4,
//             name: "John Doe",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd"
//         },
//         {
//             id: 5,
//             name: "John Doe",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd"
//         },
//     ],
//     comments: [
//         {
//             id: 1,
//             content: "This needs to be updated before next release.",
//             date_time: "2021-01-02 22:40",
//             author: "John Doe",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd"
//         },
//         {
//             id: 2,
//             content: "Looks good to me. Approved ✅",
//             date_time: "2021-01-04 14:10",
//             author: "Jane Smith",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/10/354743.webp?s=0dd11cdabebee0d6c5ce7ab387398e90"
//         },
//         {
//             id: 3,
//             content: "Let’s fix the styling before merging.",
//             date_time: "2021-01-06 09:30",
//             author: "Alice Johnson",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/7/384567.webp?s=fa5a830e6cf853b1aab424c50f517792"
//         },
//         {
//             id: 4,
//             content: "Great work overall! Just a minor typo found.",
//             date_time: "2021-01-07 17:55",
//             author: "Mark Lee",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/12/422825.webp?s=af30e02d81f02165d942b7a257aa3bc0"
//         }
//     ],
//     activity: [
//         {
//             id: 1,
//             content: "Created the initial draft for the homepage.",
//             date_time: "2021-01-02 22:40",
//             author: "John Doe",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd"
//         },
//         {
//             id: 2,
//             content: "Updated button styles on the login form.",
//             date_time: "2021-01-03 11:20",
//             author: "Jane Smith",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/10/354743.webp?s=0dd11cdabebee0d6c5ce7ab387398e90"
//         },
//         {
//             id: 3,
//             content: "Fixed a bug in the user settings page.",
//             date_time: "2021-01-05 16:40",
//             author: "Alice Johnson",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/7/384567.webp?s=fa5a830e6cf853b1aab424c50f517792"
//         },
//         {
//             id: 4,
//             content: "Merged the profile update branch into main.",
//             date_time: "2021-01-08 10:05",
//             author: "Mark Lee",
//             avatar: "https://cdn.myanimelist.net/r/84x124/images/characters/12/422825.webp?s=af30e02d81f02165d942b7a257aa3bc0"
//         }
//     ],
//     attachments: {
//         images: [],
//         files: [],
//         links: []
//     }
// }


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
    const [isOpenAddDate, setOpenAddDate] = useState(false);
    const [searchQuery, setSearchQuery] = useState(false);
    const [filteredMembers, setFilteredMembers] = useState([]);

    const dispatch = useDispatch();

    const currentBoardMembers = boards?.data.find((item) => parseInt(item.board_id) === cardData?.board_id)?.board_assignee;

    const tabsData = [
        {
            label: "All",
            value: "all",
            content: <RenderTabContent data={[...cardData?.comments ?? [], ...cardData?.activity ?? []]} isComment={false} isActivity={false} />
        },
        {
            label: "Comments",
            value: "comments",
            content: <RenderTabContent data={cardData?.comments ?? []} isComment={true} />
        },
        {
            label: "Activity",
            value: "activity",
            content: <RenderTabContent data={cardData?.activity ?? []} isActivity={true} />
        },
    ]

    const handleAddMember = (member) => {
        const memberData = { board_id: cardData.board_id, column_id: cardData?.column_id, card_id: cardData.id, user_ids: [member?.ID || member?.id] };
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

    return (
        <Modal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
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
                                <AvatarGroupList avatars={cardData?.assignee} onClick={() => setOpenAddMembers(true)} />
                            ) : (
                                <Button
                                    onClick={() => setOpenAddMembers(true)}
                                    variant="solid"
                                    bg="var(--zenboards-primary-color)"
                                    size="xs"
                                    color="#FFF"
                                >+ Add</Button>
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
                                onClick={() => setOpenAddDate(true)}
                                variant="subtle"
                                width="fit-content"
                                size="xs"
                            >+ Set Dates</Button>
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
                    <RightActions items={[
                        {
                            icon: <UserRoundMinus />,
                            label: "Leave",
                            action: () => { }
                        },
                        {
                            icon: <CalenderIcon />,
                            label: "Set Dates",
                            action: () => { }
                        },
                        {
                            icon: <LinkIcon />,
                            label: "Attachment",
                            action: () => { } // @todo: onclick here will be open a modal to upload attachment
                        },
                        {
                            icon: <MenuIcon />,
                            label: "Checklist",
                            action: () => { }
                        },
                        {
                            icon: <ServerIcon />,
                            label: "Custom Fields",
                            action: () => { }
                        },
                        {
                            icon: <UserRoundMinus />,
                            label: "Move Card",
                            action: () => { }
                        },
                    ]} />
                </Flex>

            </Flex>

            {isOpenAddMembers && (
                <SelectAndAddMembers
                    members={filteredMembers}
                    setSearchQuery={setSearchQuery}
                    assignees={cardData?.assignee}
                    setIsOpen={setOpenAddMembers}
                    suffix='task-modal'
                    addAction={handleAddMember}
                    removeAction={handleRemoveMember}
                />
            )}
            {isOpenAddDate && (
                <CustomDateDropdown setIsOpen={setOpenAddDate} columnIndex={columnIndex} cardIndex={cardIndex} cardData={cardData} />
            )}
        </Modal>
    );
};

export default TaskModal;