import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { deleteProject } from '@ZBRedux/slices/projectSlice/projectSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Button, Flex, Icon, Text } from '@chakra-ui/react';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import CreateFolder from './CreateFolder';
import CreateBoard from './CreateBoard';
import { current_user_can } from '@ZBUtils/helper';
import { reactRenderIcon } from '@ZBComponents/IconPicker/helper';
import { showNotification } from '@ZBRedux/slices/notificationSlice/notificationSlice';
import { useLocation, useNavigate } from 'react-router-dom';
import FolderMap from './FolderMap';

//icons
import { GoPlus } from 'react-icons/go';
import { FaRegTrashAlt } from 'react-icons/fa';
import { LuPencil } from 'react-icons/lu';
import { folderIcon, projectIcon, scrumIcon } from '../../../assets/icons';
import { plusIcon } from '../../../assets/staticIcons';
import SidebarSkeleton from '@ZBComponents/Skeletons/SidebarSkeleton';

const ProjectMenus = ({ setId, setOpenModal, toggleOpen, loading }) => {
    const projects = useSelector(state => state.projects);
    const navigate = useNavigate();
    const location = useLocation();
    const [openFolders, setOpenFolders] = useState(() => {
        const saved = localStorage.getItem('zenboards_open_folders');
        return saved ? JSON.parse(saved) : [];
    });
    const [openProjects, setOpenProjects] = useState(() => {
        const saved = localStorage.getItem('zenboards_open_projects');
        return saved ? JSON.parse(saved) : [];
    });
    const [openFolderModal, setOpenFolderModal] = useState(false);
    const [openBoardModal, setOpenBoardModal] = useState(false);
    const [boardID, setBoardID] = useState(null);
    const [projectId, setProjectId] = useState(null);
    const [folderId, setFolderId] = useState(null);
    const [boardType, setBoardType] = useState('kanban');

    const closeFolderModal = () => {
        setOpenFolderModal(false);
        setFolderId(null);
    };

    const dispatch = useDispatch();

    const toggleProject = (projectId) => {
        setOpenProjects((prev) => {
            const newOpenProjects = prev.includes(projectId) ? prev.filter((id) => id !== projectId) : [...prev, projectId];
            localStorage.setItem('zenboards_open_projects', JSON.stringify(newOpenProjects));
            return newOpenProjects;
        });
    };

    const toggleFolder = (folderId) => {
        setOpenFolders((prev) => {
            const newOpenFolders = prev.includes(folderId) ? prev.filter((id) => id !== folderId) : [...prev, folderId];
            localStorage.setItem('zenboards_open_folders', JSON.stringify(newOpenFolders));
            return newOpenFolders;
        });
    };

    const handleDelete = (id) => {
        dispatch(deleteProject(id));
        dispatch(showNotification({
            message: __('Project deleted successful.', 'zenboards'),
            isShow: true,
            type: 'success',
        }));
    };

    const getCreateMenuItems = (itemId) => [
        {
            type: "group",
            label: "Create",
            items: [
                {
                    icon: folderIcon,
                    label: __('Folder', 'zenboards'),
                    desc: __('Organize tasks and files', 'zenboards'),
                    value: 'folder',
                    is_pro: true,
                    styles: { marginBottom: '10px' },
                    onClick: () => {
                        setProjectId(itemId);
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
                        setBoardID(0);
                        setProjectId(itemId);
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
                        setBoardID(0);
                        setProjectId(itemId);
                        setOpenBoardModal(true);
                        setBoardType('scrum');
                    },
                }
            ],
        },
    ];

    return (
        <>
            <Flex justify="space-between" align="center" gap={1} padding=" 0 16px 8px 16px" mb={1}>
                {toggleOpen && (
                    <Text fontSize="12px" fontWeight="500" lineHeight="16px" color="#738496" p={1}>
                        {__('PROJECT', 'zenboards')}
                    </Text>
                )}
                {current_user_can?.manage_options && (
                    <Button
                        aria-label="Add project"
                        variant="plain"
                        size="xs"
                        padding="4px"
                        minWidth="auto"
                        height="auto"
                        _hover={{ bg: "var(--zenboards-secondary-color)" }}
                        onClick={() => setOpenModal(true)}
                    >
                        <Icon as={GoPlus} color="var(--zenboards-font-black)" boxSize="16px" />
                    </Button>
                )}
            </Flex>

            {loading ? (
                <SidebarSkeleton />
            ) : (
                <>
                    {(current_user_can.manage_options && projects.data?.length === 0) && (
                        <>
                            {current_user_can.manage_options && (
                                <Button
                                    aria-label="Add project"
                                    variant="plain"
                                    size="xs"
                                    padding="8px 10px"
                                    width="calc(100% - 32px)"
                                    height="auto"
                                    fontSize="12px"
                                    fontWeight="500"
                                    lineHeight="16px"
                                    color="var(--zenboards-font-black)"
                                    justifyContent="flex-start"
                                    ml={4}
                                    _hover={{ bg: "var(--zenboards-secondary-color)" }}
                                    onClick={() => setOpenModal(true)}
                                >
                                    <Icon as={GoPlus} boxSize="16px" /> {__('Create project', 'zenboards')}
                                </Button>
                            )}
                        </>
                    )}

                    {(!current_user_can.manage_options && projects.data?.length === 0) && (
                        <Text fontSize="14px" fontWeight="500" lineHeight="16px" textAlign="center" padding=" 0 16px 0px 16px">
                            {__(`You don't have any projects assigned yet.`, 'zenboards')}
                        </Text>
                    )}

                    <Box maxHeight="calc(100% - 182px)" overflowY="auto" padding="0px 0px 16px 16px"
                        css={{
                            '&::-webkit-scrollbar': {
                                width: '8px',
                            },
                            '&::-webkit-scrollbar-track': {
                                width: '6px',
                            },
                            '&::-webkit-scrollbar-thumb': {
                                background: "#CBD1D7",
                                borderRadius: '9999px',
                            },
                        }}
                    >
                        {projects.data?.length > 0 && projects.data.map((project, index, array) => {
                            return (
                                <React.Fragment key={project?.id}>
                                    <Flex
                                        alignItems="center"
                                        justifyContent="space-between"
                                        width="calc(100% - 16px)"
                                        borderRadius="4px"
                                        bg={(location.pathname === `/projects/${project?.id}` || location.pathname === `/projects/${project?.id}/`) ? 'var(--zenboards-primary-light)' : 'transparent'}
                                        mb={2}
                                        padding="6px 8px"
                                        onClick={() => {
                                            navigate("/projects/" + project?.id)
                                            toggleProject(project?.id)
                                        }}
                                        _hover={{
                                            bg: location.pathname === `/projects/${project?.id}` ? 'var(--zenboards-primary-light)' : 'var(--zenboards-secondary-color)',
                                        }}
                                        cursor="pointer"
                                    >
                                        <Flex gap={2} alignItems="center">
                                            <Text
                                                background={project?.color}
                                                fontSize="10px"
                                                fontWeight="600"
                                                lineHeight="14px"
                                                color="var(--zenboards-secondary-color)"
                                                borderRadius="4px" boxSize="20px"
                                                padding="3px 6px"
                                            >
                                                {reactRenderIcon(project?.icon)}
                                            </Text>

                                            {toggleOpen && (
                                                <Text fontSize="14px" fontWeight="500" lineHeight="20px">
                                                    {project?.title}
                                                </Text>
                                            )}
                                        </Flex>

                                        <Flex gap={2} alignItems="center">
                                            <ZBMenu
                                                variant="ghost"
                                                btnStyles={{ height: "auto", minWidth: "auto" }}
                                                items={[
                                                    {
                                                        label: __('Update', 'zenboards'),
                                                        value: 'update',
                                                        icon: <LuPencil />,
                                                        onClick: () => {
                                                            setId(project?.id);
                                                            setOpenModal(true);
                                                        },
                                                    },
                                                    {
                                                        label: __('Delete', 'zenboards'),
                                                        value: 'delete',
                                                        icon: <FaRegTrashAlt />,
                                                        styles: {
                                                            color: 'fg.error',
                                                            _hover: { bg: 'bg.error', color: 'fg.error' },
                                                        },
                                                        onClick: () => handleDelete(project?.id),
                                                    },
                                                ]}
                                            />

                                            <ZBMenu
                                                open={plusIcon()}
                                                btnStyles={{ height: "auto", minWidth: "auto" }}
                                                variant="plain"
                                                positioning={{
                                                    placement: 'right-start',
                                                    gutter: 8,
                                                    offset: { crossAxis: 8 },
                                                    flip: false,
                                                }}
                                                items={getCreateMenuItems(project?.id)}
                                            />
                                        </Flex>
                                    </Flex>

                                    <FolderMap
                                        openProjects={openProjects}
                                        project={project}
                                        setProjectId={setProjectId}
                                        setOpenBoardModal={setOpenBoardModal}
                                        setFolderId={setFolderId}
                                        setOpenFolderModal={setOpenFolderModal}
                                        toggleFolder={toggleFolder}
                                        openFolders={openFolders}
                                        setBoardID={setBoardID}
                                    />
                                </React.Fragment>
                            )
                        })}
                    </Box>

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
                                setFolderId(null);
                                setProjectId(null);
                            }}
                            project_id={projectId}
                            folder_id={folderId}
                            id={boardID}
                            boardType={boardType}
                        />
                    )}
                </>
            )}
        </>
    );
};

export default ProjectMenus;
