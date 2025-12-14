import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, Icon, Text } from '@chakra-ui/react';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { deleteBoard, updateBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';
import { createFolder, deleteFolder } from '@ZBRedux/slices/projectSlice/folderActions';
import { copyToClipboard, site_url } from '@ZBUtils/helper';

//icons
import { GoLink } from 'react-icons/go';
import { TbDroplet } from 'react-icons/tb';
import { LuCopy, LuPencil } from 'react-icons/lu';
import { FaPlus, FaRegStar } from 'react-icons/fa6';
import { HiOutlineArchive } from 'react-icons/hi';
import { FaRegTrashAlt } from 'react-icons/fa';
import { boardIcon, folderIcon } from '../../../assets/staticIcons';
import { MdOutlineCheckBoxOutlineBlank, MdRadioButtonChecked, MdRadioButtonUnchecked } from 'react-icons/md';
import { IoIosLogOut } from 'react-icons/io';
import { IoCheckbox } from 'react-icons/io5';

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
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { projectId, folderId, boardId } = useParams();
    const projects = useSelector(state => state.projects.data);
    const menu = useSelector(state => state.menu.data);
    const folders = useSelector(state => state.projects.folders);
    const { data: kanbanBoards, scrumBoards } = useSelector((state) => state.boards);
    const boards = [...kanbanBoards, ...scrumBoards];
    

    const projectFolders = folders.filter(
        folder => Number(folder?.project_id) === Number(project.id)
    );

    const projectBoards = boards.filter(
        board => Number(board.project_id) === Number(project.id) && Number(board.folder_id) === 0
    );

    const handleDeleteFolder = async (folderId) => {
        const boardsInFolder = boards.filter(
            board => Number(board?.folder_id) === Number(folderId)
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

    const handleMoveToProject = (projectID, itemId, type) => {
        // const currentBoard = boards?.find(item => Number(item.id) === Number(itemId));
        // const currentFolder = folders?.find(item => Number(item.id) === Number(itemId));
        // if (type === 'board') {
        //     dispatch(updateBoard({
        //         id: currentBoard?.id,
        //         board_id: currentBoard?.id,
        //         board_title: currentBoard?.title,
        //         board_slug: currentBoard?.slug,
        //         board_type: currentBoard?.board_type,
        //         board_icon_color: currentBoard?.icon_color,
        //         board_icon_bg_color: currentBoard?.board_icon_bg_color,
        //         description: currentBoard?.description,
        //         owner_id: currentBoard?.owner_id,
        //         board_assignee: currentBoard?.board_assignee,
        //         member_count: currentBoard?.member_count,
        //         is_private: currentBoard?.is_private,
        //         project_id: projectID,
        //         folder_id: null,
        //     }))
        // } else {
        //     dispatch(createFolder({ ...currentFolder, folder_title: currentFolder?.title, project_id: projectID }))
        // }
    }
    const handleMoveToFolder = (projectID, folderID, itemId, type) => {
        // const currentBoard = boards?.find(item => Number(item.id) === Number(itemId));
        // dispatch(updateBoard({
        //     id: currentBoard?.id,
        //     board_id: currentBoard?.id,
        //     board_title: currentBoard?.title,
        //     board_slug: currentBoard?.slug,
        //     board_type: currentBoard?.board_type,
        //     board_icon_color: currentBoard?.icon_color,
        //     board_icon_bg_color: currentBoard?.board_icon_bg_color,
        //     description: currentBoard?.description,
        //     owner_id: currentBoard?.owner_id,
        //     board_assignee: currentBoard?.board_assignee,
        //     member_count: currentBoard?.member_count,
        //     is_private: currentBoard?.is_private,
        //     project_id: projectID,
        //     folder_id: folderID
        // }))
    }

    const createMoveSubmenu = (itemId, type) => {
        const currentBoard = type === 'board' && project?.boards?.find(item => Number(item.id) === Number(itemId));
        const currentBoardInFolder = type === 'board' && project?.folders?.flatMap(f => f.boards || []).find(item => Number(item.id) === Number(itemId));
        const boardToMove = currentBoard || currentBoardInFolder;
        
        const currentFolder = type === 'folder' && project?.folders?.find(item => Number(item.id) === Number(itemId));

        if (type === 'board') {
            return menu?.map(projectItem => ({
                label: (
                    <Flex alignItems={'center'} gap={2} cursor='pointer'>
                        {Number(boardToMove?.project_id) === Number(projectItem.id) ||
                         (Number(boardToMove?.project_id) === Number(project?.id)) ? (
                            <Icon
                                as={MdRadioButtonChecked}
                                cursor="pointer"
                                color="var(--zenboards-primary-color)"
                                boxSize="16px"
                            />
                        ) : (
                            <Icon
                                as={MdRadioButtonUnchecked}
                                cursor="pointer"
                                color="var(--zenboards-font-black)"
                                boxSize="16px"
                            />
                        )}
                        <Text>{projectItem?.name}</Text>
                    </Flex>
                ),
                value: `project-${projectItem?.id}`,
                submenu: [
                    // Root level option
                    {
                        label: (
                            <Flex alignItems={'center'} gap={2} cursor='pointer' justifyContent="space-between" width="100%">
                                <Text>{projectItem?.name}</Text>
                                {Number(boardToMove?.project_id) === Number(projectItem.id) && !currentBoardInFolder ? (
                                    <Icon
                                        as={IoCheckbox}
                                        cursor="pointer"
                                        color="var(--zenboards-primary-color)"
                                        boxSize="16px"
                                    />
                                ) : (
                                    <Icon
                                        as={MdOutlineCheckBoxOutlineBlank}
                                        cursor="pointer"
                                        color="var(--zenboards-font-black)"
                                        boxSize="16px"
                                    />
                                )}
                            </Flex>
                        ),
                        value: `project-root-${projectItem?.id}`,
                        onClick: () => handleMoveToProject(projectItem?.id, itemId, type)
                    },
                    // Folders in project
                    ...(projectItem?.folders?.map(folder => ({
                        label: (
                            <Flex alignItems={'center'} gap={2} cursor='pointer' justifyContent="space-between" width="100%">
                                <Text>{folder?.name}</Text>
                                {Number(currentBoardInFolder?.id) === Number(itemId) && 
                                 project?.folders?.find(f => f.boards?.some(b => Number(b.id) === Number(itemId)))?.id === Number(folder.id) ? (
                                    <Icon
                                        as={IoCheckbox}
                                        cursor="pointer"
                                        color="var(--zenboards-primary-color)"
                                        boxSize="16px"
                                    />
                                ) : (
                                    <Icon
                                        as={MdOutlineCheckBoxOutlineBlank}
                                        cursor="pointer"
                                        color="var(--zenboards-font-black)"
                                        boxSize="16px"
                                    />
                                )}
                            </Flex>
                        ),
                        value: `folder-${folder.id}`,
                        onClick: () => handleMoveToFolder(projectItem?.id, folder.id, itemId, type)
                    })) || [])
                ]
            })) || [];
        }

        // For moving folders: show only projects (folders move between projects)
        if (type === 'folder') {
            return menu?.map(projectItem => ({
                label: (
                    <Flex alignItems={'center'} gap={2} cursor='pointer'>
                        {Number(currentFolder?.project_id) === Number(projectItem.id) ? (
                            <Icon
                                as={MdRadioButtonChecked}
                                cursor="pointer"
                                color="var(--zenboards-primary-color)"
                                boxSize="16px"
                            />
                        ) : (
                            <Icon
                                as={MdRadioButtonUnchecked}
                                cursor="pointer"
                                color="var(--zenboards-font-black)"
                                boxSize="16px"
                            />
                        )}
                        <Text>{projectItem?.name}</Text>
                    </Flex>
                ),
                value: `project-${projectItem?.id}`,
                onClick: () => handleMoveToProject(projectItem?.id, itemId, type)
            })) || [];
        }

        return [];
    }

    return (
        <>
            {openProjects?.[project?.id] && (
                <Box ml={2} mt={1}>
                    {project?.boards?.length > 0 && (
                        <>
                            {project?.boards?.map((board, index) => (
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
                                            {boardIcon}
                                        </Icon>
                                        <Text fontSize="14px" fontWeight="500" lineHeight="16px">
                                            {board?.name}
                                        </Text>
                                    </Flex>

                                    <ZBMenu
                                        variant="ghost"
                                        btnStyles={{ height: "auto" }}
                                        items={[
                                            {
                                                label: __('Update', 'zenboards'),
                                                value: 'update',
                                                icon: LuPencil,
                                                onClick: () => {
                                                    setOpenBoardModal(true);
                                                    setBoardID(board.id);
                                                },
                                            },
                                            {
                                                label: __('Copy Link', 'zenboards'),
                                                value: 'copy-link',
                                                icon: GoLink,
                                                onClick: () => {
                                                    copyToClipboard(site_url + `/workspace/boards/${board.id}`);
                                                },
                                            },
                                            {
                                                label: __('Color', 'zenboards'),
                                                value: 'color',
                                                icon: TbDroplet,
                                                tag: __('Coming Soon', 'zenboards'),
                                                disabled: true,
                                                onClick: () => { },
                                            },
                                            {
                                                label: __('Favorite', 'zenboards'),
                                                value: 'favorite',
                                                icon: FaRegStar,
                                                tag: __('Coming Soon', 'zenboards'),
                                                disabled: true,
                                                onClick: () => { },
                                            },
                                            {
                                                label: __('Duplicate', 'zenboards'),
                                                value: 'duplicate',
                                                icon: LuCopy,
                                                tag: __('Coming Soon', 'zenboards'),
                                                disabled: true,
                                                onClick: () => { },
                                            },
                                            {
                                                label: __('Move', 'zenboards'),
                                                value: 'move',
                                                icon: IoIosLogOut,
                                                submenu: createMoveSubmenu(board.id, 'board')
                                            },
                                            {
                                                label: __('Archive', 'zenboards'),
                                                value: 'archive',
                                                icon: HiOutlineArchive,
                                                tag: __('Coming Soon', 'zenboards'),
                                                disabled: true,
                                                onClick: () => { },
                                            },
                                            {
                                                label: __('Delete', 'zenboards'),
                                                value: 'delete',
                                                icon: FaRegTrashAlt,
                                                styles: {
                                                    color: 'fg.error',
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

                    {project?.folders?.length > 0 && (
                        <>
                            {project?.folders?.map((folder, index) => {
                                const folderBoards = boards.filter(
                                    board => Number(board.project_id) === Number(project.id) && Number(board.folder_id) === Number(folder?.id)
                                );

                                return (
                                    <Box key={index}>
                                        <Flex
                                            justifyContent="space-between"
                                            alignItems="center"
                                            bg={folderId === folder?.id ? 'var(--zenboards-primary-light)' : 'transparent'}
                                            color={folderId === folder?.id ? 'var(--zenboards-primary-color)' : 'var(--zenboards-font-black)'}
                                            width="calc(100% - 16px)"
                                            borderRadius="4px"
                                            mb={2}
                                            padding="8px"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                e.preventDefault();
                                                toggleFolder(folder?.id);
                                                navigate(`/projects/${project?.id}/folders/${folder?.id}`);
                                            }}
                                            _hover={{ bg: folderId === folder?.id ? 'var(--zenboards-primary-light)' : 'var(--zenboards-secondary-color)' }}
                                        >
                                            <Flex alignItems="center" gap={2} cursor="pointer">
                                                <Box boxSize="16px">
                                                    {folderIcon}
                                                </Box>
                                                <Text fontSize="0.875rem" margin={0} fontWeight="500">
                                                    {folder?.name}
                                                </Text>
                                            </Flex>

                                            <ZBMenu
                                                variant="ghost"
                                                btnStyles={{ height: "auto" }}
                                                items={[
                                                    {
                                                        label: __('Update', 'zenboards'),
                                                        value: 'update',
                                                        icon: LuPencil,
                                                        onClick: () => {
                                                            setFolderId(folder?.id);
                                                            setOpenFolderModal(true);
                                                        },
                                                    },
                                                    {
                                                        label: __('Create Board', 'zenboards'),
                                                        value: 'create',
                                                        icon: FaPlus,
                                                        onClick: () => {
                                                            setProjectId(project.id);
                                                            setFolderId(folder?.id);
                                                            setOpenBoardModal(true);
                                                        },
                                                    },
                                                    {
                                                        label: __('Move', 'zenboards'),
                                                        value: 'move',
                                                        icon: IoIosLogOut,
                                                        submenu: createMoveSubmenu(folder.id, 'folder')
                                                    },
                                                    {
                                                        label: __('Delete', 'zenboards'),
                                                        value: 'delete',
                                                        icon: FaRegTrashAlt,
                                                        styles: {
                                                            color: 'fg.error',
                                                            _hover: { bg: 'bg.error', color: 'fg.error' },
                                                        },
                                                        onClick: () => {
                                                            handleDeleteFolder(folder?.id);
                                                        },
                                                    },
                                                ]}
                                            />
                                        </Flex>

                                        {openFolders?.[folder?.id] && folder?.boards?.length > 0 && (
                                            <Box ml={4} mt={1}>
                                                {folder?.boards?.map((board, boardIndex) => {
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
                                                                    {boardIcon}
                                                                </Icon>
                                                                <Text fontSize="14px" fontWeight="500" lineHeight="16px">
                                                                    {board?.name}
                                                                </Text>
                                                            </Flex>

                                                            <ZBMenu
                                                                variant="ghost"
                                                                btnStyles={{ height: "auto" }}
                                                                items={[
                                                                    {
                                                                        label: __('Update', 'zenboards'),
                                                                        value: 'update',
                                                                        icon: LuPencil,
                                                                        onClick: () => {
                                                                            setOpenBoardModal(true);
                                                                            setBoardID(board.id);
                                                                        },
                                                                    },
                                                                    {
                                                                        label: __('Copy Link', 'zenboards'),
                                                                        value: 'copy-link',
                                                                        icon: GoLink,
                                                                        onClick: () => {
                                                                            copyToClipboard(site_url + `/workspace/boards/${board.id}`);
                                                                        },
                                                                    },
                                                                    {
                                                                        label: __('Color', 'zenboards'),
                                                                        value: 'color',
                                                                        icon: TbDroplet,
                                                                        tag: __('Coming Soon', 'zenboards'),
                                                                        disabled: true,
                                                                        onClick: () => { },
                                                                    },
                                                                    {
                                                                        label: __('Favorite', 'zenboards'),
                                                                        value: 'favorite',
                                                                        icon: FaRegStar,
                                                                        tag: __('Coming Soon', 'zenboards'),
                                                                        disabled: true,
                                                                        onClick: () => { },
                                                                    },
                                                                    {
                                                                        label: __('Move', 'zenboards'),
                                                                        value: 'move',
                                                                        icon: IoIosLogOut,
                                                                        submenu: createMoveSubmenu(board.id, 'board')
                                                                    },
                                                                    {
                                                                        label: __('Duplicate', 'zenboards'),
                                                                        value: 'duplicate',
                                                                        icon: LuCopy,
                                                                        tag: __('Coming Soon', 'zenboards'),
                                                                        disabled: true,
                                                                        onClick: () => { },
                                                                    },
                                                                    {
                                                                        label: __('Archive', 'zenboards'),
                                                                        value: 'archive',
                                                                        icon: HiOutlineArchive,
                                                                        tag: __('Coming Soon', 'zenboards'),
                                                                        disabled: true,
                                                                        onClick: () => { },
                                                                    },
                                                                    {
                                                                        label: __('Delete', 'zenboards'),
                                                                        value: 'delete',
                                                                        icon: FaRegTrashAlt,
                                                                        styles: {
                                                                            color: 'fg.error',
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
