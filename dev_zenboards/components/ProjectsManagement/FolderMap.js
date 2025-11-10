import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, Icon, Text } from '@chakra-ui/react';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { deleteBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';

//icons
import { GoLink } from 'react-icons/go';
import { TbAlignBoxTopCenter, TbDroplet } from 'react-icons/tb';
import { LuCopy, LuPencil } from 'react-icons/lu';
import { FaPlus, FaRegStar } from 'react-icons/fa6';
import { HiOutlineArchive } from 'react-icons/hi';
import { FaRegTrashAlt } from 'react-icons/fa';
import { deleteFolder } from '@ZBRedux/slices/projectSlice/folderActions';
import { copyToClipboard, site_url } from '@ZBUtils/helper';
import { boardIcon, folderIcon } from '../../../assets/staticIcons';

const FolderMap = ({
    openProjects,
    project,
    setProjectId,
    setOpenBoardModal,
    setFolderId,
    setOpenFolderModal,
    toggleFolder,
    openFolders,
    setBoardID,
}) => {
    // console.log({ openFolders, openProjects });
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { projectId, folderTitle, boardId } = useParams();
    const projects = useSelector(state => state.projects.data);
    const folders = useSelector(state => state.projects.folders);
    const boards = useSelector(state => state.boards.data);
    // console.log(projects,
    //     folders,
    //     boards);

    const isProject = projects.find(project => Number(project.id) === Number(projectId));

    const projectFolders = folders.filter(
        folder => Number(folder.project_id) === Number(project.id)
    );

    const projectBoards = boards.filter(
        board => Number(board.project_id) === Number(project.id) && Number(board.folder_id) === 0
    );

    const handleDeleteFolder = async (folderId) => {
        const boardsInFolder = boards.filter(
            board => Number(board.folder_id) === Number(folderId)
        );

        if (boardsInFolder.length > 0) {
            await Promise.all(
                boardsInFolder.map((board) => dispatch(deleteBoard(board.id)))
            );
        }
        dispatch(deleteFolder(folderId));
    };

    const handleDeleteBoard = (id) => {
        dispatch(deleteBoard(id));
    };

    return (
        <>
            {openProjects.includes(project.id) && (
                <Box ml={2} mt={1}>
                    {projectBoards.length > 0 && (
                        <>
                            {projectBoards.map((board, index) => (
                                <Flex
                                    key={index}
                                    justifyContent="space-between"
                                    alignItems="center"
                                    width="calc(100% - 16px)"
                                    bg={Number(board.id) === Number(boardId) ? 'var(--zenboards-primary-light)' : 'transparent'}
                                    color={Number(board.id) === Number(boardId) ? "var(--zenboards-primary-color)" : "var(--zenboards-font-black)"}
                                    mb={2}
                                    padding="6px 8px"
                                    borderRadius="4px"
                                    _hover={{ bg: Number(board.id) === Number(boardId) ? 'var(--zenboards-primary-light)' : 'var(--zenboards-secondary-color)' }}
                                    onClick={() => {
                                        navigate(`/boards/${board.id}`);
                                    }}
                                    cursor="pointer"
                                >
                                    <Flex alignItems="center" gap={2}>
                                        <Icon
                                            fontSize="10px"
                                            fontWeight="600"
                                            lineHeight="14px"
                                            color={board?.icon_color}
                                            borderRadius="4px"
                                            boxSize="20px"
                                        >
                                            {boardIcon()}
                                        </Icon>
                                        <Text fontSize="14px" fontWeight="500" lineHeight="16px">
                                            {board?.title}
                                        </Text>
                                    </Flex>
                                    <ZBMenu
                                        variant="ghost"
                                        btnStyles={{ height: "auto" }}
                                        items={[
                                            {
                                                label: __('Update', 'zenboards'),
                                                value: 'update',
                                                icon: <LuPencil />,
                                                styles: { fontWeight: '500' },
                                                onClick: () => {
                                                    setOpenBoardModal(true);
                                                    setBoardID(board.id);
                                                },
                                            },
                                            {
                                                label: __('Copy Link', 'zenboards'),
                                                value: 'copy-link',
                                                icon: <GoLink />,
                                                styles: { fontWeight: '500' },
                                                onClick: () => {
                                                    copyToClipboard(site_url + `/workspace/boards/${board.id}`);
                                                },
                                            },
                                            {
                                                label: __('Color', 'zenboards'),
                                                value: 'color',
                                                icon: <TbDroplet />,
                                                tag: __('Coming Soon', 'zenboards'),
                                                styles: { fontWeight: '500' },
                                                disabled: true,
                                                onClick: () => { },
                                            },
                                            {
                                                label: __('Favorite', 'zenboards'),
                                                value: 'favorite',
                                                icon: <FaRegStar />,
                                                tag: __('Coming Soon', 'zenboards'),
                                                styles: { fontWeight: '500' },
                                                disabled: true,
                                                onClick: () => { },
                                            },
                                            {
                                                label: __('Duplicate', 'zenboards'),
                                                value: 'duplicate',
                                                icon: <LuCopy />,
                                                tag: __('Coming Soon', 'zenboards'),
                                                styles: { fontWeight: '500' },
                                                disabled: true,
                                                onClick: () => { },
                                            },
                                            {
                                                label: __('Archive', 'zenboards'),
                                                value: 'archive',
                                                icon: <HiOutlineArchive />,
                                                tag: __('Coming Soon', 'zenboards'),
                                                styles: { fontWeight: '500' },
                                                disabled: true,
                                                onClick: () => { },
                                            },
                                            {
                                                label: __('Delete', 'zenboards'),
                                                value: 'delete',
                                                icon: <FaRegTrashAlt />,
                                                styles: {
                                                    color: 'fg.error',
                                                    fontWeight: '600',
                                                    _hover: { bg: 'bg.error', color: 'fg.error' },
                                                },
                                                onClick: () => {
                                                    handleDeleteBoard(board.id);
                                                },
                                            },
                                        ]}
                                    />
                                </Flex>
                            ))}
                        </>
                    )}

                    {projectFolders.length > 0 && (
                        <>
                            {projectFolders.map((folder, index) => {
                                const folderBoards = boards.filter(
                                    board => Number(board.project_id) === Number(project.id) && Number(board.folder_id) === Number(folder.id)
                                    // board => Number(board.project_id) === Number(project.id) && Number(board.folder_id) !== 0
                                );
                                console.log({ folderBoards, folder }, `/projects/${project?.id}/folders/${folder?.id}`);
                                // const sliceURL = folder?.title?.trim().replace(/\s+/g, '-');

                                return (
                                    <Box key={index}>
                                        <Flex
                                            justifyContent="space-between"
                                            alignItems="center"
                                            bg={folderTitle === folder.title ? 'var(--zenboards-primary-light)' : 'transparent'}
                                            color={folderTitle === folder.title ? 'var(--zenboards-primary-color)' : 'var(--zenboards-font-black)'}
                                            width="calc(100% - 16px)"
                                            borderRadius="4px"
                                            mb={2}
                                            padding="8px"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                e.preventDefault();
                                                toggleFolder(folder?.id);
                                                navigate(`/projects/${project?.id}/folders/${folder?.title}`);
                                                // TODO: NEED TO SHOW IT WITH ID
                                                // navigate(`/projects/${project?.id}/folders/${folder?.id}`);
                                            }}
                                            _hover={{ bg: folderTitle === folder.title ? 'var(--zenboards-primary-light)' : 'var(--zenboards-secondary-color)' }}
                                        >
                                            <Flex alignItems="center" gap={2} cursor="pointer">
                                                <Icon as={folderIcon} boxSize="16px" />
                                                <Text fontSize="0.875rem" margin={0} fontWeight="500">
                                                    {folder?.title}
                                                </Text>
                                            </Flex>

                                            <ZBMenu
                                                variant="ghost"
                                                btnStyles={{ height: "auto" }}
                                                items={[
                                                    {
                                                        label: __('Update', 'zenboards'),
                                                        value: 'update',
                                                        icon: <LuPencil />,
                                                        styles: { fontWeight: '600' },
                                                        onClick: () => {
                                                            setFolderId(folder.id);
                                                            setOpenFolderModal(true);
                                                        },
                                                    },
                                                    {
                                                        label: __('Create Board', 'zenboards'),
                                                        value: 'create',
                                                        icon: <FaPlus />,
                                                        styles: { fontWeight: '600' },
                                                        onClick: () => {
                                                            setProjectId(project.id);
                                                            setFolderId(folder.id);
                                                            // setFolderId(folder.project_id);
                                                            setOpenBoardModal(true);
                                                            console.log({ folder, project });
                                                        },
                                                    },
                                                    {
                                                        label: __('Delete', 'zenboards'),
                                                        value: 'delete',
                                                        icon: <FaRegTrashAlt />,
                                                        styles: {
                                                            color: 'fg.error',
                                                            fontWeight: '600',
                                                            _hover: { bg: 'bg.error', color: 'fg.error' },
                                                        },
                                                        onClick: () => {
                                                            handleDeleteFolder(folder.id);
                                                        },
                                                    },
                                                ]}
                                            />
                                        </Flex>

                                        {/* {console.log(openFolders.includes(folder.id), folderBoards)} */}
                                        {openFolders.includes(folder.id) && folderBoards.length > 0 && (
                                            <Box ml={4} mt={1}>
                                                {/* {console.log("1")} */}
                                                {folderBoards.map((board, boardIndex) => {
                                                    // console.log({openFolders, board, folderBoards});
                                                    return (
                                                        <Flex
                                                            key={boardIndex}
                                                            justifyContent="space-between"
                                                            alignItems="center"
                                                            bg={Number(board.id) === Number(boardId) ? 'var(--zenboards-primary-light)' : 'transparent'}
                                                            color={Number(board.id) === Number(boardId) ? "var(--zenboards-primary-color)" : "var(--zenboards-font-black)"}
                                                            width="calc(100% - 16px)"
                                                            borderRadius="4px"
                                                            mb={2}
                                                            padding="6px 8px"
                                                            onClick={() => {
                                                                navigate(`/boards/${board.id}`);
                                                            }}
                                                            _hover={{ bg: Number(board.id) === Number(boardId) ? 'var(--zenboards-primary-light)' : 'var(--zenboards-secondary-color)' }}
                                                            cursor="pointer"
                                                        >
                                                            <Flex alignItems="center" gap={2}>
                                                                <Icon
                                                                    fontSize="10px"
                                                                    fontWeight="600"
                                                                    lineHeight="14px"
                                                                    color={board?.icon_color}
                                                                    borderRadius="4px"
                                                                    boxSize="20px"
                                                                >
                                                                    {boardIcon()}
                                                                </Icon>
                                                                <Text fontSize="14px" fontWeight="500" lineHeight="16px">
                                                                    {board?.title}
                                                                </Text>
                                                            </Flex>

                                                            <ZBMenu
                                                                variant="ghost"
                                                                btnStyles={{ height: "auto" }}
                                                                items={[
                                                                    {
                                                                        label: __('Update', 'zenboards'),
                                                                        value: 'update',
                                                                        icon: <LuPencil />,
                                                                        styles: { fontWeight: '500' },
                                                                        onClick: () => {
                                                                            setOpenBoardModal(true);
                                                                            setBoardID(board.id);
                                                                        },
                                                                    },
                                                                    {
                                                                        label: __('Copy Link', 'zenboards'),
                                                                        value: 'copy-link',
                                                                        icon: <GoLink />,
                                                                        styles: { fontWeight: '500' },
                                                                        onClick: () => {
                                                                            copyToClipboard(site_url + `/workspace/boards/${board.id}`);
                                                                        },
                                                                    },
                                                                    {
                                                                        label: __('Color', 'zenboards'),
                                                                        value: 'color',
                                                                        icon: <TbDroplet />,
                                                                        tag: __('Coming Soon', 'zenboards'),
                                                                        styles: { fontWeight: '500' },
                                                                        disabled: true,
                                                                        onClick: () => { },
                                                                    },
                                                                    {
                                                                        label: __('Favorite', 'zenboards'),
                                                                        value: 'favorite',
                                                                        icon: <FaRegStar />,
                                                                        tag: __('Coming Soon', 'zenboards'),
                                                                        styles: { fontWeight: '500' },
                                                                        disabled: true,
                                                                        onClick: () => { },
                                                                    },
                                                                    {
                                                                        label: __('Duplicate', 'zenboards'),
                                                                        value: 'duplicate',
                                                                        icon: <LuCopy />,
                                                                        tag: __('Coming Soon', 'zenboards'),
                                                                        styles: { fontWeight: '500' },
                                                                        disabled: true,
                                                                        onClick: () => { },
                                                                    },
                                                                    {
                                                                        label: __('Archive', 'zenboards'),
                                                                        value: 'archive',
                                                                        icon: <HiOutlineArchive />,
                                                                        tag: __('Coming Soon', 'zenboards'),
                                                                        styles: { fontWeight: '500' },
                                                                        disabled: true,
                                                                        onClick: () => { },
                                                                    },
                                                                    {
                                                                        label: __('Delete', 'zenboards'),
                                                                        value: 'delete',
                                                                        icon: <FaRegTrashAlt />,
                                                                        styles: {
                                                                            color: 'fg.error',
                                                                            fontWeight: '600',
                                                                            _hover: { bg: 'bg.error', color: 'fg.error' },
                                                                        },
                                                                        onClick: () => {
                                                                            handleDeleteBoard(board.id);
                                                                        },
                                                                    },
                                                                ]}
                                                            />
                                                        </Flex>
                                                    )
                                                })}
                                            </Box>
                                        )}
                                    </Box>
                                );
                            })}
                        </>
                    )}
                </Box>
            )}
        </>
    );
};

export default FolderMap;
