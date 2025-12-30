import React, { useMemo, useState } from 'react';
import { Button, Flex, Icon } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { __ } from "@wordpress/i18n";
import { IoIosArrowForward } from 'react-icons/io';
import { showNotification } from '@GemBoardsRedux/slices/notificationSlice/notificationSlice';
import { copyToClipboard, site_url } from '@GemBoardsUtils/helper';
import ZBMenu from '@GemBoardsComponents/Chakra/GemBoardMenu';
import { LuCopy, LuPencil } from 'react-icons/lu';
import { folderIcon, projectIcon, scrumIcon} from '../../../assets/icons';
import { FaRegStar } from 'react-icons/fa';
import { GoLink } from 'react-icons/go';
import { TbDroplet } from 'react-icons/tb';
import { HiOutlineArchive } from 'react-icons/hi';
import CreateBoard from './CreateBoard';
import CreateFolder from './CreateFolder';
import ProjectBreadCrumbSkeleton from '@GemBoardsComponents/Skeletons/ProjectBreadCrumbSkeleton';

const ProjectBreadcrumbs = () => {
    const { projectId, boardId, folderId } = useParams();
    const navigate = useNavigate();
    
    const [openFolderModal, setOpenFolderModal] = useState(false);
    const [openBoardModal, setOpenBoardModal] = useState(false);
    const [boardType, setBoardType] = useState('kanban');

    const menu = useSelector(state => state.menu.data);
    const dispatch = useDispatch();

    // Find current board from menu structure (search all projects)
    const currentBoard = useMemo(() => {
        if (!boardId) return null;

        // Search in all projects
        for (let project of (menu || [])) {
            // Search in root level boards
            if (project.boards) {
                const board = project.boards.find(b => Number(b.id) === Number(boardId));
                if (board) {
                    return { ...board, project_id: project.id, folder_id: null };
                }
            }

            // Search in folders' boards
            if (project.folders) {
                for (let folder of project.folders) {
                    if (folder.boards) {
                        const board = folder.boards.find(b => Number(b.id) === Number(boardId));
                        if (board) {
                            return { ...board, project_id: project.id, folder_id: folder.id };
                        }
                    }
                }
            }
        }

        return null;
    }, [boardId, menu]);

    // Find current project - use projectId from URL, or get from current board
    const currentProject = useMemo(() => {
        let searchProjectId = projectId;
        
        // If no projectId in URL but we have a board, use its project_id
        if (!searchProjectId && currentBoard?.project_id) {
            searchProjectId = currentBoard.project_id;
        }

        return menu?.find(project => Number(project.id) === Number(searchProjectId));
    }, [menu, projectId, currentBoard]);

    // Find current folder from menu structure
    const currentFolder = useMemo(() => {
        if (!folderId && !currentBoard?.folder_id) return null;

        if (!currentProject) return null;

        // Determine which folder to search for
        const folderToFind = folderId || currentBoard?.folder_id;

        return currentProject.folders?.find(folder => Number(folder.id) === Number(folderToFind));
    }, [folderId, currentBoard, currentProject]);

    // Show menus based on what's currently being viewed
    const showProjectMenu = !boardId && !folderId && !!currentProject;
    const showFolderMenu = !boardId && !!currentFolder;

    const closeFolderModal = () => {
        setOpenFolderModal(false);
        // setFolderId(null);
    };

    const handleCopyLink = () => {
        copyToClipboard(window.location.href);

        dispatch(
            showNotification({
                message: __("Link copied to clipboard", "gemboards"),
                isShow: true,
                type: "success",
            })
        );
    };

    const projectMenus = useMemo(() => [
        {
            icon: folderIcon,
            label: __('Folder', 'gemboards'),
            desc: __('Organize tasks and files', 'gemboards'),
            value: 'folder',
            is_pro: true,
            styles: { marginBottom: '10px' },
            onClick: () => {
                setOpenFolderModal(true);
            }
        },
        {
            icon: projectIcon,
            label: __('Kanban', 'gemboards'),
            desc: __('Manage workflow with boards', 'gemboards'),
            value: 'kanban',
            styles: { marginBottom: '10px' },
            onClick: () => {
                setOpenBoardModal(true);
                setBoardType('kanban');
            }
        },
        {
            icon: scrumIcon,
            label: __('Scrum', 'gemboards'),
            desc: __('Plan and track work in sprints', 'gemboards'),
            value: 'scrum',
            is_pro: true,
            onClick: () => {
                setOpenBoardModal(true);
                setBoardType('scrum');
            },
        }
    ], []);

    const folderMenus = useMemo(() => [
        {
            label: __('Update', 'gemboards'),
            value: 'update',
            icon: LuPencil,
            onClick: () => {
                setOpenFolderModal(true);
            },
        },
        { styles: { borderBottom: "1px solid var(--gemboards-border-color)", _hover: { bg: "transparent" } } },
        {
            icon: projectIcon,
            label: __('Kanban', 'gemboards'),
            desc: __('Manage workflow with boards', 'gemboards'),
            value: 'kanban',
            styles: { margin: '10px 0' },
            onClick: () => {
                setOpenBoardModal(true);
                setBoardType('kanban');
            }
        },
        {
            icon: scrumIcon,
            label: __('Scrum', 'gemboards'),
            desc: __('Plan and track work in sprints', 'gemboards'),
            value: 'scrum',
            is_pro: true,
            onClick: () => {
                setOpenBoardModal(true);
                setBoardType('scrum');
            },
        },
        // {
        //     label: __('Move', 'gemboards'),
        //     value: 'move',
        //     icon: <IoIosLogOut />,
        //     submenu: createMoveSubmenu(folderId, 'folder')
        // },
        // {
        //     label: __('Delete', 'gemboards'),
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
    ], []);

    const handleBoardCopyLink = () => {
        copyToClipboard(site_url + `/workspace/boards/${boardId}`)

        dispatch(
            showNotification({
                message: __("Link copied to clipboard", "gemboards"),
                isShow: true,
                type: "success",
            })
        );
    };

    const boardMenus = useMemo(() => [
        {
            label: __('Update', 'gemboards'),
            value: 'update',
            icon: LuPencil,
            onClick: () => {
                setOpenBoardModal(true);
            },
        },
        {
            label: __('Copy Link', 'gemboards'),
            value: 'copy-link',
            icon: GoLink,
            onClick: handleBoardCopyLink,
        },
        {
            label: __('Favorite', 'gemboards'),
            value: 'favorite',
            icon: FaRegStar,
            tag: __('Coming Soon', 'gemboards'),
            disabled: true,
            onClick: () => { },
        },
        {
            label: __('Duplicate', 'gemboards'),
            value: 'duplicate',
            icon: LuCopy,
            tag: __('Coming Soon', 'gemboards'),
            disabled: true,
            onClick: () => { },
        },
        // {
        //     label: __('Move', 'gemboards'),
        //     value: 'move',
        //     icon: <IoIosLogOut />,
        //     // submenu: createMoveSubmenu(boardId, 'board')
        // },
        {
            label: __('Archive', 'gemboards'),
            value: 'archive',
            icon: HiOutlineArchive,
            tag: __('Coming Soon', 'gemboards'),
            disabled: true,
            onClick: () => { },
        },
        // {
        //     label: __('Delete', 'gemboards'),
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
    ], [boardId]);

    return (
        <>
            {!currentProject && !currentBoard ? (
                <ProjectBreadCrumbSkeleton />
            ) : (
                <Flex justifyContent="space-between" borderBottom="1px solid var(--gemboards-border-color)" padding="8px 16px 8px 6px" mb="8px" width="100%">
                    <Flex alignItems="center" flexWrap="wrap">
                        <Button
                            variant="link"
                            fontWeight="400" fontSize="14px" lineHeight="20px" color="var(--gemboards-font-color)" padding="4px 12px" height="auto"
                            onClick={() => navigate(`/projects/${currentProject?.id}`)}
                        >
                            {currentProject?.name}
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
                                items={projectMenus}
                            />
                        )}

                        {currentFolder && (
                            <>
                                <Icon as={IoIosArrowForward} size="sm" />
                                <Button
                                    variant="link"
                                    fontWeight="400" fontSize="14px" lineHeight="20px" color="var(--gemboards-font-color)" padding="4px 12px" height="auto"
                                    onClick={() =>
                                        navigate(`/projects/${currentProject?.id}/folders/${encodeURIComponent(currentFolder?.id)}`)
                                    }
                                >
                                    {currentFolder?.name}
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
                                    fontWeight="400" fontSize="14px" lineHeight="20px" color="var(--gemboards-font-color)" padding="4px 12px" height="auto"
                                    onClick={() => navigate(`/boards/${currentBoard?.id}`)}
                                >
                                    {currentBoard?.name}
                                </Button>
                                {!!boardId && ( 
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

                    <Button size="xs" bg="var(--gemboards-primary-color)" onClick={handleCopyLink}>
                        {__("Share", "gemboards")}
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
