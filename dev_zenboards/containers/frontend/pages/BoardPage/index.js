import React, { useEffect, useState } from 'react';
import { __ } from '@wordpress/i18n';
import {
    Box,
    Button,
    Grid,
    GridItem,
    Input,
    InputGroup,
    Text
} from '@chakra-ui/react';
import { GridIcon, MenuIcon, SearchIcon } from '../../../../../assets/StaticIcons';
import BoardCard from '@ZComponents/Card/BoardCard';
import { useDispatch, useSelector } from 'react-redux';
import { createBoard, getAllBoards, updateBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';
import { useNavigate } from 'react-router-dom';
import Loader from '@ZComponents/Loader';
import BoardDrawer from '../BoardPage/BoardDrawer/BoardDrawer';
import { Formik } from 'formik';
import {
    activeOptions,
    ascendingOptions,
    getBoardsInitialValue,
    initialColumnData,
} from './helper';
import { createColumn } from '@ZRedux/slices/BoardSlice/columns/columns';
import Dropdown from '@ZComponents/Dropdown';
import EmptyState from '@ZComponents/EmptyState';
import { addMemberToBoard } from '@ZRedux/slices/BoardSlice/boardMember/boardMember';
import { current_user_id } from '@ZUtils/helper';

const BoardPage = () => {
    const boards = useSelector((state) => state.boards);
    const [openDrawer, setOpenDrawer] = useState(false);
    const [dataFetchingStatus, setDataFetchingStatus] = useState(false);
    const [id, setId] = useState(null);
    const [layout, setLayout] = useState('grid');
    const [isOpenCardId, setIsOpenCardId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredBoards, setFilteredBoards] = useState([]);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        if (!boards.data || (boards.data && boards.data.length <= 1)) {
            setDataFetchingStatus(true);
            dispatch(getAllBoards()).then(({ payload }) => {
                setDataFetchingStatus(false);
            })
        }
    }, []);

    useEffect(() => {
        if (boards.data.length > 0) {
            setFilteredBoards(boards?.data.filter(board =>
                board?.board_title.toLowerCase().includes(searchTerm.toLowerCase())
            ));
        }
    }, [searchTerm, boards?.data]);

    const onSubmit = async (values, { setSubmitting, resetForm }) => {
        setSubmitting(true);
        delete values.description;

        try {
            if (!values.board_id) {
                const { payload } = await dispatch(createBoard(values));

                if (payload?.id) {
                    const columnData = initialColumnData();
                    await Promise.all(
                        columnData.map((column) =>
                            dispatch(createColumn({ ...column, board_id: payload.board_id }))
                        )
                    );
                }
                dispatch(addMemberToBoard({ board_id: payload.board_id, user_id: parseInt(current_user_id) }))
            } else {
                await dispatch(updateBoard(values));
            }
        } finally {
            resetForm();
            setOpenDrawer(false);
            setSubmitting(false);
        }
    };
    const templateColumns = layout === 'flex'
        ? "repeat(1, 1fr)"
        : {
            base: "repeat(1, 1fr)",
            sm: "repeat(2, 1fr)",
            md: "repeat(2, 1fr)",
            lg: "repeat(2, 1fr)",
            xl: "repeat(3, 1fr)"
        };

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            margin="0px auto auto auto"
            gap="40px"
            maxW="1072px"
            p="16px"
        >
            <Formik
                enableReinitialize={true}
                initialValues={getBoardsInitialValue(id, boards.data)}
                onSubmit={onSubmit}
            >
                {({ values }) => {

                    const filteredBoards = React.useMemo(() => {
                        const boardArray = Array.isArray(boards.data) ? [...boards.data] : [];

                        if (!values.filter?.sort_by_asc_desc) return boardArray;

                        return boardArray.sort((a, b) => {
                            const nameA = String(a.board_name || '').toLowerCase();
                            const nameB = String(b.board_name || '').toLowerCase();

                            if (values.filter.sort_by_asc_desc === 'asc') {
                                return nameA > nameB ? 1 : -1;
                            } else {  // 'desc'
                                return nameA > nameB ? -1 : 1;
                            }
                        });
                    }, [boards.data, values.filter?.sort_by_asc_desc]);

                    return (
                        <Box
                            display="flex"
                            flexDirection="column"
                            alignItems="center"
                            gap="24px"
                            width="100%"
                        >
                            {/* Render all boards here */}

                            <Box
                                display="flex"
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                                w="100%"
                            >
                                <Text fontSize="24px" fontWeight="600">{__('All Boards', 'zenboards')}</Text>
                                <Box
                                    display="flex"
                                    flexDirection="row"
                                    alignItems="center"
                                    gap="12px"
                                >
                                    <InputGroup flex="1" startElement={<SearchIcon />} >
                                        <Input placeholder="Search board..." />
                                    </InputGroup>

                                    <Button
                                        onClick={() => setOpenDrawer(true)}
                                        bg="var(--zenboards-primary-color)"
                                        variant="solid">
                                        <Box
                                            as="svg"
                                            viewBox="0 0 24 24"
                                            boxSize="32px"
                                            fill="#ffffff"
                                            xmlns="http://www.w3.org/2000/svg"
                                            color="#ffffff"
                                        >
                                            <path d="M6 12H18" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                            <path d="M12 18V6" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                        </Box>
                                        {__('Add new board', 'zenboards')}
                                    </Button>

                                    <BoardDrawer
                                        openDrawer={openDrawer}
                                        setOpenDrawer={setOpenDrawer}
                                    />
                                </Box>
                            </Box>

                            <Box
                                display="flex"
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="space-between"
                                w="100%"
                            >
                                <Box
                                    display="flex"
                                    flexDirection="row"
                                    alignItems="center"
                                    gap="8px"

                                >
                                    <Text
                                        fontSize="16px"
                                        fontWeight="400"
                                        color="gray.800"
                                    >{__('Filter by', 'zenboards')}</Text>
                                    <Dropdown
                                        name='filter.sort_by_act_inact'
                                        placeholder='Select'
                                        options={activeOptions}
                                        isMulti={false}
                                    />
                                    <Dropdown
                                        name='filter.sort_by_asc_desc'
                                        placeholder='Select'
                                        options={ascendingOptions}
                                        isMulti={false}
                                    />
                                </Box>
                                <Box
                                    display="flex"
                                    flexDirection="row"
                                    alignItems="center"
                                    gap="8px"
                                >
                                    <Button onClick={() => setLayout('grid')} bg=
                                        {layout === "grid" ? '#E0E4E8' : '#FFF'} variant="outline" borderRadius="4px">
                                        <GridIcon />
                                    </Button>
                                    <Button onClick={() => setLayout('flex')} bg={layout === "flex" ? '#E0E4E8' : '#FFF'} variant="outline" borderRadius="4px">
                                        <MenuIcon />
                                    </Button>
                                </Box>
                            </Box>

                            <Box
                                padding="16px"
                                borderRadius="6px"
                                bg="#FFF"
                                boxShadow="var(--zenboards-box-shadow)"
                                w="100%"
                            >
                                {dataFetchingStatus ? (
                                    <Loader />
                                ) : (
                                    <>
                                        {searchTerm && filteredBoards.length === 0 ? (
                                            <EmptyState
                                                label={__('No boards found', 'zenboards')}
                                                message={__('Try adjusting your search or create a new board', 'zenboards')}
                                            />
                                        ) : (
                                            <Grid
                                                templateColumns={templateColumns}
                                                gap="16px"
                                            >
                                                {(searchTerm ? filteredBoards : boards?.data).map(item => (
                                                    <GridItem colSpan={1} key={item.board_id}>
                                                        <BoardCard
                                                            setId={setId}
                                                            setOpenDrawer={setOpenDrawer}
                                                            id={item.board_id}
                                                            title={item.board_title}
                                                            status={item.board_status}
                                                            tag={item.board_type}
                                                            onClick={() => {
                                                                navigate(`/boards/${item.board_id}`)
                                                            }}
                                                            width={layout === 'grid' ? '325px' : '100%'}
                                                            memberCount={item.member_count}
                                                            members={item?.board_assignee ?? []}
                                                            isOpen={isOpenCardId}
                                                            setIsOpen={setIsOpenCardId}
                                                        />
                                                    </GridItem>
                                                ))}
                                            </Grid>
                                        )}
                                    </>
                                )}
                            </Box>
                        </Box>
                    )
                }}
            </Formik >
        </Box >
    );
};

export default BoardPage;