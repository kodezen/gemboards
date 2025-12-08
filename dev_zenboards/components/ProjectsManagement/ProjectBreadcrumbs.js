import React, { useMemo, useState } from 'react';
import { Button, Flex, Icon, Skeleton, SkeletonText, Text } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { __ } from "@wordpress/i18n";
import { IoIosArrowForward, IoIosLogOut } from 'react-icons/io';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import { copyToClipboard, site_url } from '@ZBUtils/helper';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';

import { LuCopy, LuPencil } from 'react-icons/lu';
import { folderIcon, projectIcon, scrumIcon} from '../../../assets/icons';
import { FaPlus, FaRegStar, FaRegTrashAlt } from 'react-icons/fa';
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


// old code, it was declared in the TopBar component before.

// import React, { useState } from 'react';
// import { __ } from '@wordpress/i18n';
// import { Button, Flex, Icon, Menu, Portal, Text } from '@chakra-ui/react';
// import { useSelector, useDispatch } from 'react-redux';
// import { useParams, useNavigate } from 'react-router-dom';
// import { IoIosArrowForward } from 'react-icons/io';
// import { BsThreeDots } from 'react-icons/bs';
// import { LuChevronRight, LuPencil, LuCopy } from 'react-icons/lu';
// import { FaRegTrashAlt, FaRegStar, FaPlus } from 'react-icons/fa';
// import { GoLink, GoPlus } from 'react-icons/go';
// import { TbDroplet } from 'react-icons/tb';
// import { HiOutlineArchive } from 'react-icons/hi';
// import ReactFormikModal from '@ZBComponents/Modal/ReactFormikModal';
// import { createProject, deleteProject } from '@ZBRedux/slices/projectSlice/projectSlice';
// import { deleteFolder } from '@ZBRedux/slices/projectSlice/folderActions';
// import { deleteBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';
// import { copyToClipboard, site_url } from '@ZBUtils/helper';
// import MarketingTag from '@ZBComponents/MarketingTag';
// import { folderIcon, projectIcon, scrumIcon } from '../../../assets/icons';
// import { addMemberToBoard } from '@ZBRedux/slices/BoardSlice/boardMember/boardMember';
// import CreateBoard from '@ZBComponents/ProjectsManagement/CreateBoard';
// import CreateFolder from '@ZBComponents/ProjectsManagement/CreateFolder';
// import { getInitialValues } from '@ZBComponents/ProjectsManagement/helper';
// import CreateProjectFormInner from '@ZBComponents/ProjectsManagement/CreateProject/CreateProjectFormInner';

// const BoardTopBar = () => {
//     const projects = useSelector(state => state?.projects?.data);
//     const boards = useSelector((state) => state.boards);
//     const folders = useSelector((state) => state?.projects?.folders);
//     const { boardId: urlBoardId } = useParams();
//     const matchedBoard = boards?.data.find((item) => parseInt(item.board_id) === parseInt(urlBoardId));

//     const dispatch = useDispatch();
//     const navigate = useNavigate();

//     // State for modals
//     const [openProjectModal, setOpenProjectModal] = useState(false);
//     const [openFolderModal, setOpenFolderModal] = useState(false);
//     const [openBoardModal, setOpenBoardModal] = useState(false);
//     const [selectedProjectId, setSelectedProjectId] = useState(null);
//     const [selectedFolderId, setSelectedFolderId] = useState(null);
//     const [selectedBoardId, setSelectedBoardId] = useState(null);
//     const [createBoardProjectId, setCreateBoardProjectId] = useState(null);
//     const [createBoardFolderId, setCreateBoardFolderId] = useState(null);
//     const [drawerOpen, setDrawerOpen] = useState(false);

//     const handleEditProject = () => {
//         setSelectedProjectId(matchedBoard?.project_id);
//         setOpenProjectModal(true);
//     };

//     const handleDeleteProject = () => {
//         dispatch(deleteProject(matchedBoard?.project_id));
//         navigate('/'); // Navigate away after deletion
//     };

//     const handleEditFolder = () => {
//         setSelectedFolderId(matchedBoard?.folder_id);
//         setOpenFolderModal(true);
//     };

//     const handleDeleteFolder = async () => {
//         // Get all boards in this folder
//         const folderBoards = boards?.data.filter(board => board.folder_id === matchedBoard?.folder_id);

//         if (folderBoards && folderBoards.length > 0) {
//             await Promise.all(folderBoards.map((board) => dispatch(deleteBoard(board.board_id))))
//                 .then(() => dispatch(deleteFolder(matchedBoard?.folder_id)));
//         } else {
//             dispatch(deleteFolder(matchedBoard?.folder_id));
//         }

//         // Navigate to first board of the project or home
//         const projectBoards = boards?.data.filter(b => b.project_id === matchedBoard?.project_id && b.board_id !== matchedBoard?.board_id);
//         if (projectBoards.length > 0) {
//             navigate(`/boards/${projectBoards[0].board_id}`);
//         } else {
//             navigate('/');
//         }
//     };

//     const handleEditBoard = () => {
//         setSelectedBoardId(matchedBoard?.board_id);
//         setCreateBoardProjectId(matchedBoard?.project_id);
//         setCreateBoardFolderId(matchedBoard?.folder_id);
//         setOpenBoardModal(true);
//     };

//     const handleDeleteBoard = () => {
//         dispatch(deleteBoard(matchedBoard?.board_id));

//         // Navigate to another board in the same project or home
//         const projectBoards = boards?.data.filter(b => b.project_id === matchedBoard?.project_id && b.board_id !== matchedBoard?.board_id);
//         if (projectBoards.length > 0) {
//             navigate(`/boards/${projectBoards[0].board_id}`);
//         } else {
//             navigate('/');
//         }
//     };

//     const handleCreateBoard = () => {
//         setCreateBoardProjectId(matchedBoard?.project_id);
//         setCreateBoardFolderId(matchedBoard?.folder_id);
//         setSelectedBoardId(null); // Important: clear board ID for creation
//         setOpenBoardModal(true);
//     };

//     const closeProjectModal = () => {
//         setOpenProjectModal(false);
//         setSelectedProjectId(null);
//     };

//     const onSubmitProjectHandler = async (values, action) => {
//         try {
//             if (!values?.id) {
//                 // 1. Create project
//                 const { payload: projectPayload } = await dispatch(createProject(values));

//                 // 2. Create initial board (directly under project, no folder)
//                 const initialBoardData = {
//                     id: 0,
//                     board_title: 'List',
//                     board_slug: 'list',
//                     board_type: 'kanaban',
//                     description: '',
//                     owner_id: current_user_id,
//                     project_id: projectPayload?.id,
//                     folder_id: null,
//                     board_assignee: [],
//                     member_count: 0,
//                 };
//                 const { payload: boardPayload } = await dispatch(createBoardAction(initialBoardData));

//                 // 3. Create default columns
//                 const columns = initialColumnData();
//                 await Promise.all(
//                     columns.map(col =>
//                         dispatch(createColumn({ ...col, board_id: boardPayload?.board_id }))
//                     )
//                 );

//                 // 4. Add current user to board
//                 await dispatch(addMemberToBoard({
//                     board_id: boardPayload?.board_id,
//                     user_id: current_user_id
//                 }));

//                 // 5. Add selected members to the board
//                 if (values?.selectedMembers && values?.selectedMembers.length > 0) {
//                     await Promise.all(
//                         values?.selectedMembers.map(member =>
//                             dispatch(addMemberToBoard({
//                                 board_id: boardPayload?.board_id,
//                                 user_id: member.id
//                             }))
//                         )
//                     );
//                 }
//             } else {
//                 // Update project if id exists
//                 const projectBoard = boards?.data?.find((board) => board?.project_id === values?.id);

//                 await dispatch(createProject(values));

//                 // Update board members if members changed
//                 if (projectBoard && values?.selectedMembers) {
//                     const currentMemberIds = projectBoard?.board_assignee?.map(m => m.id) || [];
//                     const newMemberIds = values.selectedMembers.map(m => m.id);

//                     // Add new members
//                     const membersToAdd = values?.selectedMembers.filter(m => !currentMemberIds.includes(m.id));
//                     await Promise.all(
//                         membersToAdd.map(member =>
//                             dispatch(addMemberToBoard({
//                                 board_id: projectBoard?.board_id,
//                                 user_id: member?.id
//                             }))
//                         )
//                     );
//                 }
//             }
//         } catch (error) {
//             console.error("Error in onSubmitProjectHandler:", error);
//         } finally {
//             action.setSubmitting(false);
//             closeProjectModal();
//         }
//     };

//     const closeFolderModal = () => {
//         setOpenFolderModal(false);
//         setSelectedFolderId(null);
//     };

//     const closeBoardModal = () => {
//         setOpenBoardModal(false);
//         setSelectedBoardId(null);
//         setCreateBoardProjectId(null);
//         setCreateBoardFolderId(null);
//     };

//     const createMenuOptions = [
//         {
//             icon: folderIcon,
//             title: __('Folder', 'zenboards'),
//             desc: __('Organize tasks and files', 'zenboards'),
//             value: 'folder',
//             onclick: () => {
//                 setSelectedFolderId(null);
//                 setOpenFolderModal(true);
//             }
//         },
//         {
//             icon: projectIcon,
//             title: __('Kanban', 'zenboards'),
//             desc: __('Manage workflow with boards', 'zenboards'),
//             value: 'kanban',
//             onclick: () => {
//                 handleCreateBoard();
//             },
//         },
//         {
//             icon: scrumIcon,
//             title: __('Scrum (Coming soon)', 'zenboards'),
//             desc: __('Plan and track work in sprints', 'zenboards'),
//             value: 'scrum',
//             tag: __('Comming Soon', 'zenboards'),
//             onclick: () => { },
//             disabled: true,
//         },
//     ];

//     return (
//         <>
//             {projects.length > 0 && (
//                 <Flex align="center" flexWrap="wrap" borderBottom="1px solid var(--zenboards-border-color)" padding="8px 0px" mb="8px">
//                     <Text fontWeight="400" fontSize="14px" lineHeight="20px" color="var(--zenboards-font-color)" padding="4px 12px">
//                         {projects?.find(p => p.id === matchedBoard?.project_id)?.title}
//                     </Text>
//                     {matchedBoard?.folder_id ? (
//                         <>
//                             <Icon as={IoIosArrowForward} size="sm" />
//                             <Text fontWeight="400" fontSize="14px" lineHeight="20px" color="var(--zenboards-font-color)" padding="4px 12px">
//                                 {folders?.find(f => f.id === matchedBoard?.folder_id)?.title}
//                             </Text>
//                         </>
//                     ) : null}
//                     <Icon as={IoIosArrowForward} size="sm" />
//                     <Text fontWeight="400" fontSize="14px" lineHeight="20px" color="var(--zenboards-font-color)" padding="4px 12px">
//                         {matchedBoard?.board_title}
//                     </Text>

//                     <Menu.Root size="sm">
//                         <Menu.Trigger asChild>
//                             <Button variant="plain" height="auto" size="xs">
//                                 <BsThreeDots />
//                             </Button>
//                         </Menu.Trigger>
//                         <Portal>
//                             <Menu.Positioner>
//                                 <Menu.Content>
//                                     {/* Edit Project Menu */}
//                                     <Menu.Root>
//                                         <Menu.TriggerItem
//                                             value="update-project"
//                                             onClick={handleEditProject}
//                                         >
//                                             <Flex gap={2} alignItems="center">
//                                                 <LuPencil />
//                                                 <Text fontWeight="600">{__('Update', 'zenboards')}</Text>
//                                             </Flex>
//                                         </Menu.TriggerItem>
//                                     </Menu.Root>

//                                     <Menu.Root positioning={{ placement: "right-start", gutter: 2 }}>
//                                         <Menu.TriggerItem>
//                                             {__('Create new', 'zenboards')} <LuChevronRight />
//                                         </Menu.TriggerItem>
//                                         <Portal>
//                                             <Menu.Positioner>
//                                                 <Menu.Content>
//                                                     {createMenuOptions.map((item) => (
//                                                         <Menu.Item
//                                                             key={item.value}
//                                                             value={item.value}
//                                                             onClick={item.onclick}
//                                                             marginTop='6px'
//                                                             disabled={item?.disabled}
//                                                         >
//                                                             <Flex gap='8px' alignItems="flex-start">
//                                                                 <Icon size="sm">{item.icon}</Icon>
//                                                                 <Flex direction="column">
//                                                                     <Text
//                                                                         as="span"
//                                                                         color="var(--zenboards-font-black)"
//                                                                         fontSize="14px"
//                                                                         fontWeight="500"
//                                                                         lineHeight="20px"
//                                                                     >
//                                                                         {item.title}
//                                                                         {item?.tag && (
//                                                                             <MarketingTag
//                                                                                 tag={item.tag}
//                                                                             />
//                                                                         )}
//                                                                     </Text>
//                                                                     <Text
//                                                                         as="span"
//                                                                         color="var(--zenboards-font-color)"
//                                                                         fontSize="12px"
//                                                                         fontWeight="400"
//                                                                         lineHeight="16px"
//                                                                     >
//                                                                         {item?.desc}
//                                                                     </Text>
//                                                                 </Flex>
//                                                             </Flex>
//                                                         </Menu.Item>
//                                                     ))}
//                                                 </Menu.Content>
//                                             </Menu.Positioner>
//                                         </Portal>
//                                     </Menu.Root>

//                                     {/* Edit Folder Menu - Only show if folder exists */}
//                                     {matchedBoard?.folder_id ? (
//                                         <Menu.Root positioning={{ placement: "right-start", gutter: 2 }}>
//                                             <Menu.TriggerItem>
//                                                 {__('Edit Folder', 'zenboards')} <LuChevronRight />
//                                             </Menu.TriggerItem>
//                                             <Portal>
//                                                 <Menu.Positioner>
//                                                     <Menu.Content>
//                                                         <Menu.Item
//                                                             value="update-folder"
//                                                             onClick={handleEditFolder}
//                                                         >
//                                                             <Flex gap={2} alignItems="center">
//                                                                 <LuPencil />
//                                                                 <Text fontWeight="600">{__('Update', 'zenboards')}</Text>
//                                                             </Flex>
//                                                         </Menu.Item>
//                                                         <Menu.Item
//                                                             value="create-board-folder"
//                                                             onClick={handleCreateBoard}
//                                                         >
//                                                             <Flex gap={2} alignItems="center">
//                                                                 <FaPlus />
//                                                                 <Text fontWeight="600">{__('Create Board', 'zenboards')}</Text>
//                                                             </Flex>
//                                                         </Menu.Item>
//                                                         <Menu.Item
//                                                             value="delete-folder"
//                                                             onClick={handleDeleteFolder}
//                                                             css={{
//                                                                 color: 'fg.error',
//                                                                 fontWeight: '600',
//                                                                 _hover: { bg: 'bg.error', color: 'fg.error' }
//                                                             }}
//                                                         >
//                                                             <Flex gap={2} alignItems="center">
//                                                                 <FaRegTrashAlt />
//                                                                 <Text fontWeight="600">{__('Delete', 'zenboards')}</Text>
//                                                             </Flex>
//                                                         </Menu.Item>
//                                                     </Menu.Content>
//                                                 </Menu.Positioner>
//                                             </Portal>
//                                         </Menu.Root>
//                                     ) : null}

//                                     {/* Edit Board/List Menu */}
//                                     <Menu.Root positioning={{ placement: "right-start", gutter: 2 }}>
//                                         <Menu.TriggerItem>
//                                             {__('Edit List', 'zenboards')} <LuChevronRight />
//                                         </Menu.TriggerItem>
//                                         <Portal>
//                                             <Menu.Positioner>
//                                                 <Menu.Content>
//                                                     <Menu.Item
//                                                         value="update-board"
//                                                         onClick={handleEditBoard}
//                                                     >
//                                                         <Flex gap={2} alignItems="center">
//                                                             <LuPencil />
//                                                             <Text fontWeight="500">{__('Update', 'zenboards')}</Text>
//                                                         </Flex>
//                                                     </Menu.Item>
//                                                     <Menu.Item
//                                                         value="copy-link"
//                                                         onClick={() => copyToClipboard(site_url + `/workspace/boards/${matchedBoard?.board_id}`)}
//                                                     >
//                                                         <Flex gap={2} alignItems="center">
//                                                             <GoLink />
//                                                             <Text fontWeight="500">{__('Copy Link', 'zenboards')}</Text>
//                                                         </Flex>
//                                                     </Menu.Item>
//                                                     <Menu.Item
//                                                         value="color"
//                                                         disabled={true}
//                                                     >
//                                                         <Flex gap={2} alignItems="center" justifyContent="space-between" width="100%">
//                                                             <Flex gap={2} alignItems="center">
//                                                                 <TbDroplet />
//                                                                 <Text fontWeight="500">{__('Color', 'zenboards')}</Text>
//                                                             </Flex>
//                                                             <MarketingTag tag={__('Comming Soon', 'zenboards')} />
//                                                         </Flex>
//                                                     </Menu.Item>
//                                                     <Menu.Item
//                                                         value="favorite"
//                                                         disabled={true}
//                                                     >
//                                                         <Flex gap={2} alignItems="center" justifyContent="space-between" width="100%">
//                                                             <Flex gap={2} alignItems="center">
//                                                                 <FaRegStar />
//                                                                 <Text fontWeight="500">{__('Favorite', 'zenboards')}</Text>
//                                                             </Flex>
//                                                             <MarketingTag tag={__('Comming Soon', 'zenboards')} />
//                                                         </Flex>
//                                                     </Menu.Item>
//                                                     <Menu.Item
//                                                         value="duplicate"
//                                                         disabled={true}
//                                                     >
//                                                         <Flex gap={2} alignItems="center" justifyContent="space-between" width="100%">
//                                                             <Flex gap={2} alignItems="center">
//                                                                 <LuCopy />
//                                                                 <Text fontWeight="500">{__('Duplicate', 'zenboards')}</Text>
//                                                             </Flex>
//                                                             <MarketingTag tag={__('Comming Soon', 'zenboards')} />
//                                                         </Flex>
//                                                     </Menu.Item>
//                                                     <Menu.Item
//                                                         value="archive"
//                                                         disabled={true}
//                                                     >
//                                                         <Flex gap={2} alignItems="center" justifyContent="space-between" width="100%">
//                                                             <Flex gap={2} alignItems="center">
//                                                                 <HiOutlineArchive />
//                                                                 <Text fontWeight="500">{__('Archive', 'zenboards')}</Text>
//                                                             </Flex>
//                                                             <MarketingTag tag={__('Comming Soon', 'zenboards')} />
//                                                         </Flex>
//                                                     </Menu.Item>
//                                                     <Menu.Item
//                                                         value="delete-board"
//                                                         onClick={handleDeleteBoard}
//                                                         css={{
//                                                             color: 'fg.error',
//                                                             fontWeight: '600',
//                                                             _hover: { bg: 'bg.error', color: 'fg.error' }
//                                                         }}
//                                                     >
//                                                         <Flex gap={2} alignItems="center">
//                                                             <FaRegTrashAlt />
//                                                             <Text fontWeight="600">{__('Delete', 'zenboards')}</Text>
//                                                         </Flex>
//                                                     </Menu.Item>
//                                                 </Menu.Content>
//                                             </Menu.Positioner>
//                                         </Portal>
//                                     </Menu.Root>

//                                     <Menu.Root>
//                                         <Menu.TriggerItem
//                                             value="delete-project"
//                                             onClick={handleDeleteProject}
//                                             css={{
//                                                 color: 'fg.error',
//                                                 fontWeight: '600',
//                                                 _hover: { bg: 'bg.error', color: 'fg.error' }
//                                             }}
//                                         >
//                                             <Flex gap={2} alignItems="center">
//                                                 <FaRegTrashAlt />
//                                                 <Text fontWeight="600">{__('Delete', 'zenboards')}</Text>
//                                             </Flex>
//                                         </Menu.TriggerItem>
//                                     </Menu.Root>
//                                 </Menu.Content>
//                             </Menu.Positioner>
//                         </Portal>
//                     </Menu.Root>
//                 </Flex>
//             )}

//             {/* Modals */}
//             {openProjectModal && (
//                 <ReactFormikModal
//                     title={__(selectedProjectId ? 'Update Project' : 'Create Project', 'zenboards')}
//                     isOpen={openProjectModal}
//                     onRequestClose={closeProjectModal}
//                     submitButtonLabel={__(selectedProjectId ? 'Update' : 'Create', 'zenboards')}
//                     suffix="create-projects"
//                     size="small"
//                     formik={{
//                         enableReinitialize: true,
//                         initialValues: getInitialValues(selectedProjectId, projects, boards.data),
//                         onSubmit: onSubmitProjectHandler,
//                     }}
//                     style={{
//                         overlay: {
//                             background: drawerOpen ? 'transparent' : 'rgba(41, 42, 46, 0.28)',
//                             overflow: 'visible',
//                             display: 'flex',
//                             justifyContent: 'center',
//                             zIndex: 9999,
//                         },
//                         content: {
//                             inset: 'unset',
//                             padding: 0,
//                             border: 0,
//                             overflow: 'none',
//                             marginTop: '50px',
//                         },
//                     }}
//                 >
//                     <CreateProjectFormInner drawerOpen={drawerOpen} setDrawerOpen={setDrawerOpen} />
//                 </ReactFormikModal>
//             )}

//             {openFolderModal && (
//                 <CreateFolder
//                     openModal={openFolderModal}
//                     onRequestClose={closeFolderModal}
//                     project_id={createBoardProjectId || matchedBoard?.project_id}
//                     id={selectedFolderId}
//                 />
//             )}

//             {openBoardModal && (
//                 <CreateBoard
//                     isOpen={openBoardModal}
//                     onRequestClose={closeBoardModal}
//                     project_id={createBoardProjectId || matchedBoard?.project_id}
//                     folder_id={createBoardFolderId || matchedBoard?.folder_id}
//                     id={selectedBoardId}
//                 />
//             )}
//         </>
//     );
// };

// export default BoardTopBar;
