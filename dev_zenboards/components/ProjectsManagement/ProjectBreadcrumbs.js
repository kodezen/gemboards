import React, { useMemo, useState } from 'react';
import { Button, Flex, Icon } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { __ } from "@wordpress/i18n";
import { IoIosArrowForward } from 'react-icons/io';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import { copyToClipboard, site_url } from '@ZBUtils/helper';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import { LuCopy, LuPencil } from 'react-icons/lu';
import { folderIcon, projectIcon, scrumIcon} from '../../../assets/icons';
import { FaRegStar } from 'react-icons/fa';
import { GoLink } from 'react-icons/go';
import { TbDroplet } from 'react-icons/tb';
import { HiOutlineArchive } from 'react-icons/hi';
import CreateBoard from './CreateBoard';
import CreateFolder from './CreateFolder';
import ProjectBreadCrumbSkeleton from '@ZBComponents/Skeletons/ProjectBreadCrumbSkeleton';

const ProjectBreadcrumbs = () => {
    const { projectId, boardId, folderId } = useParams();
    const navigate = useNavigate();
    
    const [openFolderModal, setOpenFolderModal] = useState(false);
    const [openBoardModal, setOpenBoardModal] = useState(false);
    const [boardType, setBoardType] = useState('kanban');

    const projects = useSelector(state => state.projects.data);
    const folders = useSelector(state => state.projects.folders);
    const {data: kanbanBoards, scrumBoards} = useSelector(state => state.boards);
    const boards = [...kanbanBoards, ...scrumBoards];
    const showFolderMenu = !boardId && folderId;
    const showProjectMenu = !boardId && !folderId && projectId;

    const dispatch = useDispatch();
    const currentBoard = useMemo(() => {
        if (!boardId) return null;
        return boards.find(board => Number(board.id) === Number(boardId));
    }, [boardId, boards]);

    const singleProjectId = useMemo(() => {
        if (projectId) return Number(projectId);
        return currentBoard ? Number(currentBoard.project_id) : null;
    }, [projectId, currentBoard]);

    const currentFolder = useMemo(() => {
        if (!folderId && !currentBoard) return null;

        if (currentBoard) {
            return folders.find(folder => Number(folder.id) === Number(currentBoard.folder_id));
        }

        if (Number(folderId)) {
            return folders.find(folder => Number(folder.id) === Number(folderId));
        }

        return folders.find(
            folder => folder.title.toLowerCase() === decodeURIComponent(folderId).toLowerCase()
        );
    }, [folderId, currentBoard, folders]);

    const currentProject = projects.find(
        project => Number(project.id) === singleProjectId
    );

    const closeFolderModal = () => {
        setOpenFolderModal(false);
        // setFolderId(null);
    };

    const handleCopyLink = () => {
        copyToClipboard(window.location.href);

        dispatch(
            showNotification({
                message: __("Link copied to clipboard", "zenboards"),
                isShow: true,
                type: "success",
            })
        );
    };

    const projectMenus = () => [
        {
            icon: folderIcon,
            label: __('Folder', 'zenboards'),
            desc: __('Organize tasks and files', 'zenboards'),
            value: 'folder',
            is_pro: true,
            styles: { marginBottom: '10px' },
            onClick: () => {
                setOpenFolderModal(true);
            }
        },
        {
            icon: projectIcon,
            label: __('Kanban', 'zenboards'),
            desc: __('Manage workflow with boards', 'zenboards'),
            value: 'kanban',
            styles: { marginBottom: '10px' },
            onClick: () => {
                setOpenBoardModal(true);
                setBoardType('kanban');
            }
        },
        {
            icon: scrumIcon,
            label: __('Scrum', 'zenboards'),
            desc: __('Plan and track work in sprints', 'zenboards'),
            value: 'scrum',
            is_pro: true,
            onClick: () => {
                setOpenBoardModal(true);
                setBoardType('scrum');
            },
        }
    ];

    const folderMenus = [
        {
            label: __('Update', 'zenboards'),
            value: 'update',
            icon: <LuPencil />,
            onClick: () => {
                setOpenFolderModal(true);
            },
        },
        {
            icon: projectIcon,
            label: __('Kanban', 'zenboards'),
            desc: __('Manage workflow with boards', 'zenboards'),
            value: 'kanban',
            styles: { marginBottom: '10px' },
            onClick: () => {
                setOpenBoardModal(true);
                setBoardType('kanban');
            }
        },
        {
            icon: scrumIcon,
            label: __('Scrum', 'zenboards'),
            desc: __('Plan and track work in sprints', 'zenboards'),
            value: 'scrum',
            is_pro: true,
            onClick: () => {
                setOpenBoardModal(true);
                setBoardType('scrum');
            },
        },
        // {
        //     label: __('Move', 'zenboards'),
        //     value: 'move',
        //     icon: <IoIosLogOut />,
        //     submenu: createMoveSubmenu(folderId, 'folder')
        // },
        // {
        //     label: __('Delete', 'zenboards'),
        //     value: 'delete',
        //     icon: <FaRegTrashAlt />,
        //     styles: {
        //         color: 'fg.error',
        //         _hover: { bg: 'bg.error', color: 'fg.error' },
        //     },
        //     onClick: () => {
        //         // handleDeleteFolder(folderId);
        //     },
        // },
    ];

    const boardMenus = [
        {
            label: __('Update', 'zenboards'),
            value: 'update',
            icon: <LuPencil />,
            onClick: () => {
                setOpenBoardModal(true);
            },
        },
        {
            label: __('Copy Link', 'zenboards'),
            value: 'copy-link',
            icon: <GoLink />,
            onClick: () => {
                copyToClipboard(site_url + `/workspace/boards/${boardId}`);
            },
        },
        {
            label: __('Color', 'zenboards'),
            value: 'color',
            icon: <TbDroplet />,
            tag: __('Coming Soon', 'zenboards'),
            disabled: true,
            onClick: () => { },
        },
        {
            label: __('Favorite', 'zenboards'),
            value: 'favorite',
            icon: <FaRegStar />,
            tag: __('Coming Soon', 'zenboards'),
            disabled: true,
            onClick: () => { },
        },
        {
            label: __('Duplicate', 'zenboards'),
            value: 'duplicate',
            icon: <LuCopy />,
            tag: __('Coming Soon', 'zenboards'),
            disabled: true,
            onClick: () => { },
        },
        // {
        //     label: __('Move', 'zenboards'),
        //     value: 'move',
        //     icon: <IoIosLogOut />,
        //     // submenu: createMoveSubmenu(boardId, 'board')
        // },
        {
            label: __('Archive', 'zenboards'),
            value: 'archive',
            icon: <HiOutlineArchive />,
            tag: __('Coming Soon', 'zenboards'),
            disabled: true,
            onClick: () => { },
        },
        // {
        //     label: __('Delete', 'zenboards'),
        //     value: 'delete',
        //     icon: <FaRegTrashAlt />,
        //     styles: {
        //         color: 'fg.error',
        //         _hover: { bg: 'bg.error', color: 'fg.error' },
        //     },
        //     onClick: () => {
        //         // handleDeleteBoard(boardId);
        //     },
        // },
    ];

    return (
        <>
            {!currentProject ? (
                <ProjectBreadCrumbSkeleton />
            ) : (
                <Flex justifyContent="space-between" borderBottom="1px solid var(--zenboards-border-color)" padding="8px 16px 8px 6px" mb="8px" width="100%">
                    <Flex alignItems="center" flexWrap="wrap">
                        <Button
                            variant="link"
                            fontWeight="400" fontSize="14px" lineHeight="20px" color="var(--zenboards-font-color)" padding="4px 12px" height="auto"
                            onClick={() => navigate(`/projects/${currentProject?.id}`)}
                        >
                            {currentProject?.title}
                        </Button>

                        {showProjectMenu && ( 
                            <ZBMenu
                                variant="ghost"
                                btnStyles={{ height: "auto", minWidth: "auto" }}
                                positioning={{
                                    placement: 'right-start',
                                    gutter: 8,
                                    offset: { crossAxis: 8 },
                                    flip: false,
                                }}
                                items={projectMenus()}
                            />
                        )}

                        {currentFolder && (
                            <>
                                <Icon as={IoIosArrowForward} size="sm" />
                                <Button
                                    variant="link"
                                    fontWeight="400" fontSize="14px" lineHeight="20px" color="var(--zenboards-font-color)" padding="4px 12px" height="auto"
                                    onClick={() =>
                                        navigate(`/projects/${currentProject?.id}/folders/${encodeURIComponent(currentFolder?.id)}`)
                                    }
                                >
                                    {currentFolder?.title}
                                </Button>
                                {showFolderMenu && ( 
                                    <ZBMenu
                                        variant="ghost"
                                        btnStyles={{ height: "auto", minWidth: "auto" }}
                                        positioning={{
                                            placement: 'right-start',
                                            gutter: 8,
                                            offset: { crossAxis: 8 },
                                            flip: false,
                                        }}
                                        items={folderMenus}
                                    />
                                )}
                            </>
                        )}

                        {currentBoard && (
                            <>
                                <Icon as={IoIosArrowForward} size="sm" />
                                <Button
                                    variant="link"
                                    fontWeight="400" fontSize="14px" lineHeight="20px" color="var(--zenboards-font-color)" padding="4px 12px" height="auto"
                                    onClick={() => navigate(`/boards/${currentBoard?.id}`)}
                                >
                                    {currentBoard?.title}
                                </Button>
                                {boardId && ( 
                                    <ZBMenu
                                        variant="ghost"
                                        btnStyles={{ height: "auto", minWidth: "auto" }}
                                        positioning={{
                                            placement: 'right-start',
                                            gutter: 8,
                                            offset: { crossAxis: 8 },
                                            flip: false,
                                        }}
                                        items={boardMenus}
                                    />
                                )}
                            </>
                        )}
                    </Flex>

                    <Button size="xs" bg="var(--zenboards-primary-color)" onClick={handleCopyLink}>
                        {__("Share", "zenboards")}
                    </Button>

                    {openFolderModal && (
                        <CreateFolder
                            openModal={openFolderModal}
                            onRequestClose={closeFolderModal}
                            project_id={projectId}
                            id={folderId}
                        />
                    )}

                    {openBoardModal && (
                        <CreateBoard
                            isOpen={openBoardModal}
                            onRequestClose={() => {
                                setOpenBoardModal(false);
                            }}
                            project_id={projectId}
                            folder_id={folderId}
                            id={boardId}
                            boardType={boardType}
                        />
                    )}
                </Flex>
            )}
        </>
    );
};

export default ProjectBreadcrumbs;
