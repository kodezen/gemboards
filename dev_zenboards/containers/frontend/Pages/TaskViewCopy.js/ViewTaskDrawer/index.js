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
import { FaRegFileAlt } from 'react-icons/fa';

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
        actions.setSubmitting(true)
        dispatch(updateCard(values)).then(({ payload }) => {
            actions.setValues({ ...values, ...payload.data })
            actions.setSubmitting(false)
        })
    };


    return (
        <ReactModalDrawer
            isOpen={isOpen}
            onRequestClose={onDrawerClose}
            title={cardData?.title}
            size="lg"
            backdrop={false}
            key={cardData?.id}
        >
            <Formik
                enableReinitialize
                initialValues={{
                    ...cardData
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
                        <Flex gap="10px">
                            {values?.attachments.length > 0 && (
                                <Flex mt={3} wrap="wrap" gap="10px">
                                    {values?.attachments.map((item, i) => (
                                        <Box key={i} w="100px" h="100px" border="1px solid #ddd" borderRadius="6px" overflow="hidden" display={'flex'} alignItems={'center'} justifyContent={'center'}>
                                            {item.file_type.includes("image/") ? (
                                                <img src={item.file_url} alt="Attachment" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            ) : (
                                                <Icon margin={'auto'} as={FaRegFileAlt} width={'40px'} height={'40px'} />
                                            )}
                                        </Box>
                                    ))}
                                </Flex>
                            )}
                            {uploadedPreviews.length > 0 && (
                                <Flex mt={3} wrap="wrap" gap="10px">
                                    {uploadedPreviews.map((url, i) => (
                                        <Box key={i} w="100px" h="100px" border="1px solid #ddd" borderRadius="6px" overflow="hidden" display={'flex'} alignItems={'center'} justifyContent={'center'}>
                                            {(item.file_type.includes(".jpg") ||
                                                item.file_type.includes(".jpeg") ||
                                                item.file_type.includes(".png")) ? (
                                                <img src={url} alt="Attachment" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            ) : (
                                                <Icon margin={'auto'} as={FaRegFileAlt} width={'40px'} height={'40px'} />
                                            )}
                                        </Box>
                                    ))}
                                </Flex>
                            )}
                        </Flex>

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
