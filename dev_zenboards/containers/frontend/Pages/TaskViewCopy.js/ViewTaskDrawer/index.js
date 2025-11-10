// import React, { useEffect, useState } from 'react';
// import { __ } from '@wordpress/i18n';
// import MentionParser from '@ZBComponents/Mention/MentionParser';
// import { Box, Button, Flex, Image, Text, Textarea, Wrap, WrapItem, Heading, Icon } from '@chakra-ui/react';
// import { ajax_url, capitalizeFirstLetter, current_user_id, zenboards_nonce } from '@ZBUtils/helper';
// import { useNavigate } from 'react-router-dom';
// import RenderTabContent from './RenderTabContent';
// import CustomDateDropdown from './CustomDateSelector';
// import { useDispatch, useSelector } from 'react-redux';
// import SelectAndAddMembers from '@ZBComponents/SelectAndAddMembers';
// import { addMemberToCard, removeMemberFromCard } from '@ZBRedux/slices/BoardSlice/cardMember/cardMember';
// import MoveCardDropdown from './MoveCardDropdown';
// import Labels from './Labels';
// import axios from 'axios';
// import AttachmentsModal from './AttachmentsModal';
// import Select from 'react-select';
// import Checklist from './Checklist';
// import CheckListPopover from './Checklist/CheckListPopover';
// import ZBDrawer from '@ZBComponents/Chakra/ZBDrawer';
// import { Formik } from 'formik';
// import ZBTabs from '@ZBComponents/Chakra/Tabs';

// //icons
// import { LuPencilLine } from "react-icons/lu";
// import { FaRegCalendarAlt } from "react-icons/fa";
// import { FiUploadCloud } from "react-icons/fi";
// import { GoTag } from "react-icons/go";
// import { loadingIcon } from "../../../../../../assets/icons";
// import { CiFlag1 } from 'react-icons/ci';
// import { IoIosArrowDown } from 'react-icons/io';
// import { CiSquareCheck } from "react-icons/ci";
// import Assignee from './components/assignee';
// import CardDate from './components/cardDate';
// import { RiArrowDownSLine } from 'react-icons/ri';
// import AutoSave from '@ZBComponents/Formik/AutoSave';
// import { updateCard } from '@ZBRedux/slices/BoardSlice/cards/cards';

// const priorityOptions = [
//     { value: 'high', label: <Text as="span" color="#C9372C" display="flex" alignItems="center" gap="6px" fontSize="14px" fontWeight="500"><CiFlag1 /> {__('High', 'zenboards')}</Text> },
//     { value: 'medium', label: <Text as="span" color="#E2B203" display="flex" alignItems="center" gap="6px" fontSize="14px" fontWeight="500"><CiFlag1 /> {__('Medium', 'zenboards')}</Text> },
//     { value: 'low', label: <Text as="span" color="#454F59" display="flex" alignItems="center" gap="6px" fontSize="14px" fontWeight="500"><CiFlag1 /> {__('Low', 'zenboards')}</Text> },
// ];

// const ViewTask = ({
//     isOpen,
//     setIsOpen,
//     card: cardData,
//     cardIndex,
//     columnIndex
// }) => {
//     const boards = useSelector((state) => state.boards);
//     // const { setFieldValue, handleSubmit } = useFormikContext();
//     const [filteredMembers, setFilteredMembers] = useState([]);
//     const [tabValue, setTabValue] = useState('all');
//     const [isOpenAddMembersFromRight, setOpenAddMembersFromRight] = useState(false);
//     const [isOpenAddDateFromRight, setOpenAddDateFromRight] = useState(false);
//     const [isOpenAddMembers, setOpenAddMembers] = useState(false);
//     const [isOpenMoveCard, setIsOpenMoveCard] = useState(false);
//     const [isEditingDesc, setIsEditingDesc] = useState(false);
//     const [isOpenAddDate, setOpenAddDate] = useState(false);
//     const [searchQuery, setSearchQuery] = useState(false);
//     const [isOpenChecklistPopover, setOpenChecklistPopover] = useState(false);
//     const [openAttachmentModal, setOpenAttachmentModal] = useState(false);

//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     const currentBoard = boards?.data.find((item) => parseInt(item.board_id) === cardData?.board_id);
//     const currentBoardMembers = currentBoard?.board_assignee;

//     const tabsData = [
//         {
//             label: __("All", "zenboards"),
//             value: "all",
//             content: <RenderTabContent data={[...cardData?.comments ?? [], ...cardData?.activity ?? []]} isComment={false} isActivity={false} cardData={cardData} />
//         },
//         {
//             label: __("Comments", "zenboards"),
//             value: "comments",
//             content: <RenderTabContent data={cardData?.comments ?? []} isComment={true} cardData={cardData} />
//         },
//         // {
//         //     label: __("Activity", "zenboards"),
//         //     value: "activity",
//         //     content: <RenderTabContent data={cardData?.activity ?? []} isActivity={true} />
//         // },
//     ]

//     const handleAddMember = (member) => {
//         const memberData = { board_id: cardData.board_id, column_id: cardData?.column_id, card_id: cardData.id, user_id: member?.ID || member?.id };
//         dispatch(addMemberToCard(memberData));
//     }

//     const handleRemoveMember = (member) => {
//         const memberData = { board_id: cardData.board_id, column_id: cardData?.column_id, card_id: cardData.id, user_id: member?.ID || member?.id };
//         dispatch(removeMemberFromCard(memberData));
//     }

//     useEffect(() => {
//         if (searchQuery) {
//             const filteredMembers = currentBoardMembers.filter((member) => member?.name.toLowerCase().includes(searchQuery.toLowerCase()));
//             setFilteredMembers(filteredMembers);
//         } else setFilteredMembers(currentBoardMembers);
//     }, [searchQuery, currentBoardMembers]);

//     const isCurrentUserInThisTask = cardData?.assignee?.find((member) => member?.id === parseInt(current_user_id));
//     const [uploadedPreviews, setUploadedPreviews] = useState([]);

//     // Drag and Drop upload and Control + V upload all files
//     const uploadFile = async (file) => {
//         const formData = new FormData();
//         formData.append('action', `zenboards/upload_task_attachment`);
//         formData.append('task_id', cardData.task_id);
//         formData.append('file', file);
//         formData.append('security', zenboards_nonce);

//         const response = await axios.post(ajax_url, formData);
//         if (response.data?.success && response?.data?.data?.file_url) {
//             setUploadedPreviews(prev => [...prev, response?.data?.data?.file_url]);
//         }
//     };

//     const taskPriority = cardData?.priority?.length > 0 ? cardData?.priority?.map(p => ({
//         name: capitalizeFirstLetter(p.name),
//         value: p.slug,
//     })) : [];

//     const onDrawerClose = () => {
//         navigate(`/boards/${cardData?.board_id}`);
//         setIsOpen(false);
//     }

//     console.log({cardData})


//     const onSubmitHandler = (values, actions) => {
//         console.log({values})
//         const updatedTask = {
//             card_data: values,
//             id: cardData.task_id,
//             title: cardData.title,
//             content: cardData.description,
//             excerpt: "",
//         }

//         // Update card via backend
//         dispatch(updateCard({ ...updatedTask, id: values.task_id })).finally(() => {
//             actions?.setSubmitting(false);
//         })
//     }

//     return (
//         <>
//             <ZBDrawer
//                 size="lg"
//                 backdrop={false}
//                 open={isOpen}
//                 onOpenChange={() => {
//                     setIsOpen(!isOpen);
//                     // navigate(`/boards/${cardData?.board_id}`)
//                 }}
//                 closeOnInteractOutside={false}
//                 close={onDrawerClose}
//                 title={cardData?.title}
//             >
//                 <Formik
//                     enableReinitialize={true}
//                     initialValues={{
//                         // board_id: cardData.board_id,
//                         // column_id: cardData.column_id,
//                         // due_date: cardData?.due_date ? cardData?.due_date : "",
//                         // sort_order: cardData?.sort_order ?? 0,
//                         // sprint_id: cardData?.sprint_id ?? 0,
//                         // archived: cardData?.archived ?? false,
//                     }}
//                     onSubmit={onSubmitHandler}
//                 >
//                     {({ values, setFieldValue, handleSubmit }) => {
//                         // console.log({values})
//                         return (
//                             <>
//                                 <AutoSave />
//                                 <Heading fontSize="24px" fontWeight="600" color="var(--zenboards-text-color)" paddingBottom={6}>
//                                     {__(cardData?.title, "zenboards")}
//                                 </Heading>

//                                 <Flex direction="column" gap={2} marginBottom={4}>
//                                     <Flex alignItems="center">
//                                         <Flex gap={2} alignItems="center" minWidth="140px">
//                                             {loadingIcon}
//                                             <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
//                                                 {__("Status", "zenboards")}
//                                             </Text>
//                                         </Flex>

//                                         <Button bg="#E0E4E8" color="var(--zenboards-text-color)" padding="4px 8px" height="auto" display="flex" gap={1} alignItems="center" fontSize="12px" onClick={() => setIsOpenMoveCard(true)}>
//                                             {currentBoard?.columns?.find(column => column?.id === cardData?.column_id)?.title ? (
//                                                 __(capitalizeFirstLetter(currentBoard?.columns?.find(column => column?.id === cardData?.column_id)?.title), "zenboards")
//                                             ) : (
//                                                 __("Move card", "zenboards")
//                                             )}
//                                             <Icon as={RiArrowDownSLine} size="sm" />
//                                         </Button>
//                                     </Flex>
//                                     {/* // Assignee  */}
//                                     <Assignee
//                                         cardData={cardData}
//                                         setOpenAddMembersFromRight={setOpenAddMembersFromRight}
//                                         setOpenAddMembers={setOpenAddMembers}
//                                         removeAction={handleRemoveMember}
//                                     />
//                                     {/* //  Date  */}
//                                     <CardDate
//                                         setOpenAddDate={setOpenAddDate}
//                                         setOpenAddDateFromRight={setOpenAddDateFromRight}
//                                         cardData={cardData}
//                                     />

//                                     <Flex alignItems="center">
//                                         <Flex gap={2} alignItems="center" minWidth="140px">
//                                             <CiFlag1 />
//                                             <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
//                                                 {__("Priority", "zenboards")}
//                                             </Text>
//                                         </Flex>

//                                         <Select
//                                             name="board_type"
//                                             options={priorityOptions}
//                                             placeholder={
//                                                 <Text as="span" color="#454F59" display="flex" alignItems="center" gap="6px" fontSize="14px">
//                                                     <CiFlag1 /> {__('Select Priority', 'zenboards')}
//                                                 </Text>
//                                             }
//                                             className="zenboards-select zenboards-select--width-full zenboards-select--transparent zenboards-select--task-view-priority"
//                                             classNamePrefix="zenboards-select"
//                                             defaultValue={priorityOptions.find(opt => opt.value === (taskPriority.length > 0 ? taskPriority[0].value : ''))}
//                                             onChange={(e) => {
//                                                 setFieldValue('priority', e.value)
//                                                 // setFieldValue('column_id', cardData?.column_id);
//                                                 // setFieldValue('task_id', cardData?.task_id);
//                                                 handleSubmit();
//                                             }}
//                                         />
//                                     </Flex>

//                                     <Flex alignItems="center">
//                                         <Flex gap={2} alignItems="center" minWidth="140px">
//                                             <GoTag />
//                                             <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
//                                                 {__("Label", "zenboards")}
//                                             </Text>
//                                         </Flex>

//                                         <Labels cardData={cardData} />
//                                     </Flex>

//                                     <Flex alignItems="flex-start">
//                                         <Flex gap={2} alignItems="center" minWidth="140px">
//                                             <LuPencilLine />
//                                             <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
//                                                 {__("Description", "zenboards")}
//                                             </Text>
//                                         </Flex>

//                                         {(isEditingDesc || !cardData.description) ? (
//                                             <Box
//                                                 id="dropZone"
//                                                 onDragOver={(e) => e.preventDefault()}
//                                                 onDrop={(e) => {
//                                                     e.preventDefault();
//                                                     const files = Array.from(e.dataTransfer.files);
//                                                     files.forEach(uploadFile);
//                                                 }}
//                                                 onPaste={e => {
//                                                     const items = e.clipboardData.items;
//                                                     for (const item of items) {
//                                                         if (item.kind === 'file') {
//                                                             const file = item.getAsFile();
//                                                             if (file) uploadFile(file);
//                                                         }
//                                                     }
//                                                 }}
//                                                 width="100%"
//                                             >
//                                                 <Textarea
//                                                     autoFocus
//                                                     outline="none"
//                                                     border="none"
//                                                     padding="0"
//                                                     placeholder="Add more detailed description..."
//                                                     name='task_description'
//                                                     defaultValue={cardData.description}
//                                                     onBlur={(e) => {
//                                                         setFieldValue(`description`, e.target.value);
//                                                         setFieldValue('task_id', cardData.task_id);
//                                                         handleSubmit();
//                                                         setIsEditingDesc(false);
//                                                     }}
//                                                 />
//                                             </Box>
//                                         ) : (
//                                             <>
//                                                 <Text
//                                                     fontSize="14px"
//                                                     color="#454F59"
//                                                     fontWeight="400"
//                                                     width="100%"
//                                                     onClick={() => setIsEditingDesc(true)}
//                                                 >
//                                                     <MentionParser htmlString={cardData?.description ?? ''} />
//                                                 </Text>
//                                             </>
//                                         )}
//                                     </Flex>
//                                 </Flex>

//                                 <Text color="#161A1D" fontSize="14px" fontWeight="600">
//                                     {__("Attachments", "zenboards")}
//                                 </Text>

//                                 <Button onClick={() => { setOpenAttachmentModal(true) }} display="flex" gap={1} alignItems="center" borderWidth="1px" borderColor="var(--zenboards-border-color)" bg="transparent" color="var(--zenboards-font-color)" width="100%" marginTop="12px">
//                                     <FiUploadCloud /> {__("Upload", "zenboards")}
//                                 </Button>

//                                 {/* {cardData?.attachments && cardData.attachments.length > 0 && (
//                                     cardData.attachments?.map((attachment, index) => {
//                                         const isImage = /\.(jpg|jpeg|png|gif|webp)$/i.test(attachment.file_name || attachment.file_url);
//                                         return (
//                                             <Box
//                                                 key={index}
//                                                 height="100px"
//                                                 width="120px"
//                                                 border="1px solid #E2E8F0"
//                                                 borderRadius="8px"
//                                                 overflow="hidden"
//                                                 display="flex"
//                                                 alignItems="center"
//                                                 justifyContent="center"
//                                                 bg="#F7FAFC"
//                                                 mt={2}
//                                             >
//                                                 {isImage ? (
//                                                     <Image
//                                                         src={attachment.file_url}
//                                                         alt={attachment.file_name || `Attachment ${index + 1}`}
//                                                         objectFit="cover"
//                                                     />
//                                                 ) : (
//                                                     <Text fontSize="12px" p={2} textAlign="center" color="#4A5568">
//                                                         📄 {attachment.file_name || `File ${index + 1}`}
//                                                     </Text>
//                                                 )}
//                                             </Box>
//                                         );
//                                     })
//                                 )} */}

//                                 {/* {cardData?.attachments && cardData.attachments.length > 0 && (
//                                     <Wrap spacing="10px" mt={2}>
//                                         {uploadedPreviews.map((url, index) => (
//                                             <WrapItem key={index}>
//                                                 <Box position="relative" width="80px" height="80px">
//                                                     <Box
//                                                         position="absolute"
//                                                         top="0"
//                                                         right="0"
//                                                         bg="blackAlpha.700"
//                                                         color="white"
//                                                         borderRadius="full"
//                                                         p="2px"
//                                                         cursor="pointer"
//                                                         zIndex="1"
//                                                         onClick={() => {
//                                                             const updatedPreviews = [...uploadedPreviews];
//                                                             updatedPreviews.splice(index, 1);
//                                                             setUploadedPreviews(updatedPreviews);
//                                                         }}
//                                                     >
//                                                         ✕
//                                                     </Box>
//                                                     {/\.(jpg|jpeg|png|gif|webp)$/i.test(url) ? (
//                                                         <Image
//                                                             src={url}
//                                                             alt={`uploaded-${index}`}
//                                                             boxSize="80px"
//                                                             objectFit="cover"
//                                                             rounded="md"
//                                                             border="1px solid #ccc"
//                                                         />
//                                                     ) : (
//                                                         <Box
//                                                             display="flex"
//                                                             flexDirection="column"
//                                                             alignItems="center"
//                                                             justifyContent="center"
//                                                             boxSize="80px"
//                                                             border="1px solid #ccc"
//                                                             borderRadius="md"
//                                                             bg="gray.100"
//                                                             p={2}
//                                                             textAlign="center"
//                                                         >
//                                                             <Box fontSize="20px">📄</Box>
//                                                             <Box fontSize="10px" noOfLines={2}>
//                                                                 {uploadedPreviews[index]?.name || 'File'}
//                                                             </Box>
//                                                         </Box>
//                                                     )}
//                                                 </Box>
//                                             </WrapItem>
//                                         ))}
//                                     </Wrap>
//                                 )} */}

//                                 <Text color="#161A1D" fontSize="14px" fontWeight="600" m="16px 0 12px 0">
//                                     {__("Add Checklist", "zenboards")}
//                                 </Text>

//                                 {/* {!cardData?.checklist.length > 0 && (
//                                     <Button onClick={() => setOpenChecklistPopover(true)} display="flex" gap={1} alignItems="center" border="1px solid var(--zenboards-border-color)" bg="transparent" color="var(--zenboards-font-color)" width="100%">
//                                         <CiSquareCheck /> {__("Add Checklist", "zenboards")}
//                                     </Button>
//                                 )} */}

//                                 {/* {cardData?.checklist.length > 0 && (
//                                     <Checklist
//                                         cardData={cardData}
//                                     />
//                                 )} */}

//                                 {/* <ZBTabs
//                                     tabs={tabsData}
//                                     defaultValue="all"
//                                     onValueChange={({ value }) => setTabValue(value)}
//                                 /> */}

//                                 {/* {(isOpenAddMembers || isOpenAddMembersFromRight) && (
//                                     <SelectAndAddMembers
//                                         members={filteredMembers}
//                                         setSearchQuery={setSearchQuery}
//                                         assignees={cardData?.assignee}
//                                         setIsOpen={isOpenAddMembers ? setOpenAddMembers : setOpenAddMembersFromRight}
//                                         suffix={isOpenAddMembers ? 'task-modal' : 'task-modal-right'}
//                                         addAction={handleAddMember}
//                                         removeAction={handleRemoveMember}
//                                     />
//                                 )} */}

//                                 {/* {isOpenMoveCard && <MoveCardDropdown
//                                     currentBoard={currentBoard}
//                                     setIsOpen={setIsOpenMoveCard}
//                                     allBoards={boards?.data}
//                                     cardData={cardData}
//                                 />} */}

//                                 {/* {(isOpenAddDate || isOpenAddDateFromRight) && (
//                                     <CustomDateDropdown
//                                         setIsOpen={isOpenAddDate ? setOpenAddDate : setOpenAddDateFromRight}
//                                         columnIndex={columnIndex}
//                                         cardIndex={cardIndex}
//                                         cardData={cardData}
//                                     />
//                                 )} */}

//                                 {/* checklist pop over  */}
//                                 {/* <CheckListPopover
//                                     isOpen={isOpenChecklistPopover}
//                                     onClose={() => setOpenChecklistPopover(false)}
//                                     cardData={cardData}
//                                 /> */}


//                                 {/* </>Attachments Modal   */}
//                                 {/* <AttachmentsModal
//                                     isOpen={openAttachmentModal}
//                                     onClose={() => setOpenAttachmentModal(false)}
//                                     onFileUpload={uploadFile}
//                                 /> */}
//                             </>
//                         )
//                     }}
//                 </Formik>

//             </ZBDrawer>
//         </>
//     );
// };

// export default ViewTask;



import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import {
    Box, Button, Flex, Text, Textarea, Heading, Icon
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Formik } from 'formik';
import axios from 'axios';
import Select from 'react-select';
import ZBDrawer from '@ZBComponents/Chakra/ZBDrawer';
import AutoSave from '@ZBComponents/Formik/AutoSave';
import MentionParser from '@ZBComponents/Mention/MentionParser';
import Labels from './Labels';
import Assignee from './components/assignee';
import CardDate from './components/cardDate';
import { updateCard } from '@ZBRedux/slices/BoardSlice/cards/cards';
import {
    ajax_url, zenboards_nonce, current_user_id, capitalizeFirstLetter
} from '@ZBUtils/helper';
import { CiFlag1 } from 'react-icons/ci';
import { RiArrowDownSLine } from 'react-icons/ri';
import { GoTag } from 'react-icons/go';
import { LuPencilLine } from 'react-icons/lu';
import { FiUploadCloud } from 'react-icons/fi';
import { loadingIcon } from '../../../../../../assets/icons';
import MoveCardDropdown from './MoveCardDropdown';
import ReactModalDrawer from '@ZBComponents/Chakra/ReactModalDrawer';
import CustomDateDropdown from './CustomDateSelector';
import ZBCustomDrawer from '@ZBComponents/Chakra/ZBDrawer/ZBCustomDrawer';
import ZBTabs from '@ZBComponents/Chakra/Tabs';
import RenderTabContent from './RenderTabContent';

const priorityOptions = [
    { value: 'high', label: <Text as="span" color="#C9372C" display="flex" alignItems="center" gap="6px"><CiFlag1 /> {__('High', 'zenboards')}</Text> },
    { value: 'medium', label: <Text as="span" color="#E2B203" display="flex" alignItems="center" gap="6px"><CiFlag1 /> {__('Medium', 'zenboards')}</Text> },
    { value: 'low', label: <Text as="span" color="#454F59" display="flex" alignItems="center" gap="6px"><CiFlag1 /> {__('Low', 'zenboards')}</Text> },
];

const ViewTask = ({ isOpen, setIsOpen, card: cardData, columnIndex, cardIndex }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const boards = useSelector((state) => state.boards);
    const currentBoard = boards?.data.find((b) => Number(b.id) === Number(cardData?.board_id));
    const [uploadedPreviews, setUploadedPreviews] = useState([]);
    const [isEditingDesc, setIsEditingDesc] = useState(false);
    const [isOpenMoveCard, setIsOpenMoveCard] = useState(false);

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
            setUploadedPreviews((prev) => [...prev, response.data.data.file_url]);
        }
    };

    const onSubmitHandler = (values, actions) => {
        const payload = {
            id: cardData.id,
            title: values.title,
            description: values.description,
            board_id: cardData.board_id,
            column_id: cardData.column_id,
            due_date: values.due_date ? values.due_date : "",
            labels: values.labels.length === 0 ? "" : values.labels,
            priority: values.priority,
            sort_order: cardData.sort_order,
        };

        dispatch(updateCard(payload))
            .finally(() => actions.setSubmitting(false));
    };

    return (
        <ReactModalDrawer
            isOpen={isOpen}
            onRequestClose={onDrawerClose}
            title={cardData?.title}
            size="lg"
            backdrop={false}
            // ZBDrawer
            // open={isOpen}
            // onOpenChange={onDrawerClose}
            // closeOnInteractOutside={true}
            // title={cardData?.title}
            // size="lg"
            // backdrop={false}
            key={cardData?.id}
        >
            <Formik
                enableReinitialize
                initialValues={{
                    title: cardData?.title || '',
                    description: cardData?.description || '',
                    due_date: cardData?.due_date || '',
                    priority: cardData?.priority?.slug || '',
                    labels: cardData?.labels || [],
                }}
                onSubmit={onSubmitHandler}
            >
                {({ values, setFieldValue, handleSubmit }) => (
                    <>
                        <AutoSave />

                        <Heading fontSize="24px" fontWeight="600" color="var(--zenboards-text-color)" paddingBottom={6}>
                            {__(values?.title, "zenboards")}
                        </Heading>

                        {/* STATUS */}
                        <Flex alignItems="center" mb={2}>
                            <Flex gap={2} alignItems="center" minW="140px">
                                <Icon boxSize="16px">{loadingIcon}</Icon>
                                <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
                                    {__('Stage', 'zenboards')}
                                </Text>
                            </Flex>

                            <Button
                                bg="#E0E4E8"
                                color="var(--zenboards-text-color)"
                                padding="4px 8px"
                                height="auto"
                                display="flex"
                                gap={1}
                                alignItems="center"
                                fontSize="12px"
                                onClick={() => setIsOpenMoveCard(true)}
                            >
                                {currentBoard?.columns?.find(column => column?.id === cardData?.column_id)?.title ? (
                                    __(capitalizeFirstLetter(currentBoard?.columns?.find(column => column?.id === cardData?.column_id)?.title), "zenboards")
                                ) : (
                                    __("Move card", "zenboards")
                                )}
                                <Icon as={RiArrowDownSLine} size="sm" />
                            </Button>
                        </Flex>

                        {/* ASSIGNEE */}
                        {/* <Assignee cardData={cardData} /> */}

                        {/* DATE */}
                        <CardDate cardData={cardData} />

                        {/* PRIORITY */}
                        <Flex alignItems="center" mt={2}>
                            <Flex gap={2} alignItems="center" minW="140px">
                                <Icon as={CiFlag1} boxSize="16px" />
                                <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
                                    {__('Priority', 'zenboards')}
                                </Text>
                            </Flex>

                            <Select
                                name="priority"
                                options={priorityOptions}
                                placeholder={__('Select Priority', 'zenboards')}
                                classNamePrefix="zenboards-select"
                                className="zenboards-select zenboards-select--transparent zenboards-select--task-view-priority"
                                defaultValue={priorityOptions.find(opt => opt.value === values.priority)}
                                onChange={(e) => {
                                    setFieldValue('priority', e.value);
                                }}
                            />
                        </Flex>

                        {/* LABELS */}
                        <Flex alignItems="center" mt={3}>
                            <Flex gap={2} alignItems="center" minW="140px">
                                <Icon as={GoTag} boxSize="16px" />
                                <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
                                    {__('Label', 'zenboards')}
                                </Text>
                            </Flex>
                            <Labels cardData={cardData} />
                        </Flex>

                        {/* DESCRIPTION */}
                        <Flex alignItems="flex-start" mt={3}>
                            <Flex gap={2} alignItems="center" minWidth="140px">
                                <Icon as={LuPencilLine} boxSize="16px" />
                                <Text fontSize="14px" fontWeight="600" color="var(--zenboards-text-color)">
                                    {__("Description", "zenboards")}
                                </Text>
                            </Flex>

                            {isEditingDesc ? (
                                <Textarea
                                    autoFocus
                                    name="description"
                                    value={values.description}
                                    onChange={(e) => setFieldValue('description', e.target.value)}
                                    onBlur={() => {
                                        setIsEditingDesc(false);
                                    }}
                                    placeholder="Add a detailed description..."
                                    border="1px solid var(--zenboards-border-color)"
                                    borderRadius="6px"
                                    p={2}
                                    minH="80px"
                                />
                            ) : (
                                <Box onClick={() => setIsEditingDesc(true)} cursor="text" flex="1">
                                    {values.description ? (
                                        <MentionParser htmlString={values.description} color="gray.400" fontSize="14px" />
                                    ) : (
                                        <Text color="gray.400" fontSize="14px">Add description...</Text>
                                    )}
                                </Box>
                            )}
                        </Flex>

                        {/* ATTACHMENTS */}
                        <Text color="var(--zenboards-text-color)" fontSize="16px" fontWeight="600" mt={4}>
                            {__("Attachments", "zenboards")}
                        </Text>

                        <Button onClick={() => document.getElementById('fileInput').click()} display="flex" gap={1} alignItems="center" border="1px solid var(--zenboards-border-color)" bg="transparent" color="var(--zenboards-font-color)" width="100%" margin="12px 0">
                            <FiUploadCloud /> {__("Upload", "zenboards")}
                        </Button>

                        <input
                            id="fileInput"
                            type="file"
                            multiple
                            hidden
                            onChange={(e) => Array.from(e.target.files).forEach(uploadFile)}
                        />

                        {uploadedPreviews.length > 0 && (
                            <Flex mt={3} wrap="wrap" gap="10px">
                                {uploadedPreviews.map((url, i) => (
                                    <Box key={i} w="100px" h="100px" border="1px solid #ddd" borderRadius="6px" overflow="hidden">
                                        <img src={url} alt="Attachment" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    </Box>
                                ))}
                            </Flex>
                        )}

                        {isOpenMoveCard && (
                            <MoveCardDropdown
                                currentBoard={currentBoard}
                                setIsOpen={setIsOpenMoveCard}
                                allBoards={boards?.data}
                                cardData={cardData}
                            />
                        )}

                        <ZBTabs
                            tabs={tabsData}
                            defaultValue="all"
                            onValueChange={({ value }) => setTabValue(value)}
                        />
                    </>
                )}
            </Formik>
        </ReactModalDrawer>
    );
};

export default ViewTask;
