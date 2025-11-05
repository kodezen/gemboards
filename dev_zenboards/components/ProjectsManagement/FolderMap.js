// import React, { useMemo, useCallback } from 'react';
// import { __ } from '@wordpress/i18n';
// import { Box, Flex, Text } from '@chakra-ui/react';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
// import { deleteBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';
// import { deleteFolder } from '@ZBRedux/slices/projectSlice/folderActions';
// import { copyToClipboard, site_url } from '@ZBUtils/helper';

// import { GoLink } from 'react-icons/go';
// import { TbAlignBoxTopCenter, TbDroplet } from 'react-icons/tb';
// import { LuCopy, LuPencil } from 'react-icons/lu';
// import { FaPlus, FaRegStar } from 'react-icons/fa6';
// import { HiOutlineArchive } from 'react-icons/hi';
// import { FaRegTrashAlt } from 'react-icons/fa';
// import { folderIcon } from '../../../assets/staticIcons';

// const FolderMap = ({
// 	openProjects,
// 	project,
// 	setProjectId,
// 	setOpenBoardModal,
// 	setFolderId,
// 	setOpenFolderModal,
// 	toggleFolder,
// 	openFolders,
// 	setBoardID,
// }) => {
// 	const dispatch = useDispatch();
// 	const navigate = useNavigate();

// 	const { folders } = useSelector((state) => state.projects);
// 	const boards = useSelector((state) => state.boards);

//     const { folderMap, boardMap } = useMemo(() => {
//         const folderMap = folders.reduce((acc, folder) => {
//             (acc[folder.project_id] ||= []).push(folder);
//             return acc;
//         }, {});

//         const boardMap = {};
//         const boardsWithoutFolders = [];

//         boards.data.forEach((board) => {
//             if (board.folder_id) {
//                 (boardMap[board.folder_id] ||= []).push(board);
//             } else {
//                 boardsWithoutFolders.push(board);
//             }
//         });

//         boardsWithoutFolders.forEach((b) => {
//             (folderMap[b.project_id] ||= []).push(b);
//         });

//         return { folderMap, boardMap };
//     }, [folders, boards.data]);

// 	const handleDeleteFolder = useCallback(
// 		async (folderId) => {
// 			const boardsInFolder = boardMap[folderId] || [];
// 			if (boardsInFolder.length > 0) {
// 				await Promise.all(
// 					boardsInFolder.map((b) => dispatch(deleteBoard(b.id)))
// 				);
// 			}
// 			dispatch(deleteFolder(folderId));
// 		},
// 		[boardMap, dispatch]
// 	);

// 	const handleBoardDelete = useCallback(
// 		(id) => dispatch(deleteBoard(id)),
// 		[dispatch]
// 	);

// 	const getBoardMenu = useCallback(
// 		(board) => [
// 			{
// 				label: __('Update', 'zenboards'),
// 				icon: <LuPencil />,
// 				onClick: () => {
// 					setOpenBoardModal(true);
// 					setBoardID(board.id);
// 				},
// 			},
// 			{
// 				label: __('Copy Link', 'zenboards'),
// 				icon: <GoLink />,
// 				onClick: () =>
// 					copyToClipboard(`${site_url}/workspace/boards/${board.id}`),
// 			},
// 			{
// 				label: __('Color', 'zenboards'),
// 				icon: <TbDroplet />,
// 				tag: __('Coming Soon', 'zenboards'),
// 				disabled: true,
// 			},
// 			{
// 				label: __('Favorite', 'zenboards'),
// 				icon: <FaRegStar />,
// 				tag: __('Coming Soon', 'zenboards'),
// 				disabled: true,
// 			},
// 			{
// 				label: __('Duplicate', 'zenboards'),
// 				icon: <LuCopy />,
// 				tag: __('Coming Soon', 'zenboards'),
// 				disabled: true,
// 			},
// 			{
// 				label: __('Archive', 'zenboards'),
// 				icon: <HiOutlineArchive />,
// 				tag: __('Coming Soon', 'zenboards'),
// 				disabled: true,
// 			},
// 			{
// 				label: __('Delete', 'zenboards'),
// 				icon: <FaRegTrashAlt />,
// 				styles: { color: 'fg.error', fontWeight: '600' },
// 				onClick: () => handleBoardDelete(board.id),
// 			},
// 		],
// 		[handleBoardDelete, setBoardID, setOpenBoardModal]
// 	);

// 	const getFolderMenu = useCallback(
// 		(folder) => [
// 			{
// 				label: __('Update', 'zenboards'),
// 				icon: <LuPencil />,
// 				onClick: () => {
// 					if (folder?.id) {
// 						setProjectId(project.id);
// 						setOpenBoardModal(true);
// 					} else {
// 						setFolderId(folder.id);
// 						setOpenFolderModal(true);
// 					}
// 				},
// 			},
// 			{
// 				label: __('Create Board', 'zenboards'),
// 				icon: <FaPlus />,
// 				onClick: () => {
// 					setProjectId(project.id);
// 					setFolderId(folder.id);
// 					setOpenBoardModal(true);
// 				},
// 			},
// 			{
// 				label: __('Delete', 'zenboards'),
// 				icon: <FaRegTrashAlt />,
// 				styles: { color: 'fg.error', fontWeight: '600' },
// 				onClick: () => handleDeleteFolder(folder.id),
// 			},
// 		],
// 		[ project.id, setFolderId, setOpenFolderModal, setProjectId, setOpenBoardModal, handleDeleteFolder ]
// 	);

// 	return (
// 		openProjects.includes(project.id) &&
// 		folderMap[project.id]?.length > 0 && (
// 			<Box ml={6} mt={1}>
// 				{folderMap[project.id].map((folder) => {
//                     const isBoard = folder?.board_type;
// 					const boardsInFolder = boardMap[folder.id] || [];
                    
// 					return (
// 						<Box key={folder.id}>
// 							<Flex
// 								justifyContent="space-between"
// 								alignItems="center"
// 								pr={4}
// 								_hover={{ bg: 'gray.100' }}
// 								borderRadius={2}
// 								onClick={(e) => {
// 									e.stopPropagation();
// 									e.preventDefault();
// 									isBoard
// 										? navigate(`/boards/${folder.id}`)
// 										: toggleFolder(folder.id);
// 								}}
// 							>
// 								<Flex alignItems="center" gap={2} p={2} cursor="pointer">
// 									<Box p={1} borderRadius={1} color={folder?.icon_color}>
// 										{isBoard ? (
// 											<TbAlignBoxTopCenter size={20} />
// 										) : (folderIcon())}
// 									</Box>
// 									<Text fontSize="0.875rem" fontWeight="500">
// 										{folder.title ?? folder?.board_title}
// 									</Text>
// 								</Flex>
// 								<ZBMenu
// 									variant="ghost"
// 									items={isBoard ? getBoardMenu(folder) : getFolderMenu(folder)}
// 								/>
// 							</Flex>

// 							{openFolders.includes(folder.id) && boardsInFolder.length > 0 && (
// 								<Box ml={4} mt={1}>
// 									{boardsInFolder.map((board) => (
// 										<Flex
// 											key={board.id}
// 											justifyContent="space-between"
// 											alignItems="center"
// 											pr={4}
// 											_hover={{ bg: 'gray.100' }}
// 											borderRadius={2}
// 											cursor="pointer"
// 											onClick={() => navigate(`/boards/${board.id}`)}
// 										>
// 											<Flex alignItems="center" gap={2} p={2}>
// 												<Box p={1} borderRadius={1} color={board.icon_color}>
// 													<TbAlignBoxTopCenter size={20} />
// 												</Box>
// 												<Text fontSize="0.875rem" fontWeight="500">
// 													{board.board_title}
// 												</Text>
// 											</Flex>
// 											<ZBMenu variant="ghost" items={getBoardMenu(board)} />
// 										</Flex>
// 									))}
// 								</Box>
// 							)}
// 						</Box>
// 					);
// 				})}
// 			</Box>
// 		)
// 	);
// };

// export default FolderMap;



// import React from 'react';
// import { __ } from '@wordpress/i18n';
// import { Box, Flex, Text } from '@chakra-ui/react';
// import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { deleteBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';

// //icons
// import { GoLink } from 'react-icons/go';
// import { TbAlignBoxTopCenter, TbDroplet } from 'react-icons/tb';
// import { LuCopy, LuPencil } from 'react-icons/lu';
// import { FaPlus, FaRegStar } from 'react-icons/fa6';
// import { HiOutlineArchive } from 'react-icons/hi';
// import { FaRegTrashAlt } from 'react-icons/fa';
// import { deleteFolder } from '@ZBRedux/slices/projectSlice/folderActions';
// import { copyToClipboard, site_url } from '@ZBUtils/helper';

// const FolderMap = ({
//     openProjects,
//     project,
//     setProjectId,
//     setOpenBoardModal,
//     setFolderId,
//     setOpenFolderModal,
//     toggleFolder,
//     openFolders,
//     setBoardID,
// }) => {
//     const { folders } = useSelector(state => state.projects);
//     const boards = useSelector(state => state.boards);

//     const navigate = useNavigate();
//     const dispatch = useDispatch();

//     // Precompute folder mapping for efficiency
//     const folderMap = folders.reduce((acc, folder) => {
//         if (!acc[folder.project_id]) acc[folder.project_id] = [];
//         acc[folder.project_id].push(folder);
//         return acc;
//     }, {});


//     // Precompute board mapping
//     const boardMap = boards.data.reduce((acc, board) => {
//         if (board.folder_id) {
//             // normal: group by folder_id
//             if (!acc[board.folder_id]) acc[board.folder_id] = [];
//             acc[board.folder_id].push(board);
//         } else {
//             // no folder_id -> push into folderMap under project_id
//             if (!folderMap[board.project_id]) folderMap[board.project_id] = [];
//             folderMap[board.project_id].push(board);
//         }
//         return acc;
//     }, {});
	
//     const handleDeleteFolder = async (id) => {
// 		// console.log({id});
// 		// console.log(boards.data, boardMap[id]);
//         if (Array.isArray(boardMap[id]) && boardMap[id].length > 0) {
// 			console.log("object 1");
//             await Promise.all(boardMap[id].map((board) => dispatch(deleteBoard(board.id))))
// 			.then(() => dispatch(deleteFolder(id)))
//             return;
//         }
// 		console.log("object 2");
//         // dispatch(deleteFolder(id));
//     };

//     const handleDeleteBoard = (id) => {
//         dispatch(deleteBoard(id));
//     };

//     return (
//         <>
//             {openProjects.includes(project.id) && folderMap[project.id]?.length > 0 && (
//                 <Box ml={6} mt={1}>
//                     {folderMap[project.id].map((folder) => {
//                         return (
//                             <Box key={folder?.id || folder?.id}>
//                                 <Flex justifyContent="space-between" alignItems={'center'} pr={4} _hover={{ bg: 'gray.100' }} borderRadius={2} onClick={(e) => {
//                                     e.stopPropagation();
//                                     e.preventDefault();
//                                     if (folder?.id) {
//                                         navigate(`/boards/${folder?.id}`);
//                                         return;
//                                     }
//                                     toggleFolder(folder?.id)
//                                 }}>
//                                     <Flex alignItems="center" gap={2} padding={2} cursor="pointer">
//                                         {folder?.id ? (
//                                             <Box padding={1} borderRadius={1} color={folder?.icon_color}>
//                                                 <TbAlignBoxTopCenter size={20} />
//                                             </Box>
//                                         ) : (
//                                             <svg
//                                                 xmlns="http://www.w3.org/2000/svg"
//                                                 width="16"
//                                                 height="13"
//                                                 viewBox="0 0 16 13"
//                                                 fill="none"
//                                             >
//                                                 <path
//                                                     d="M0.666687 11V2.33333C0.666687 1.8029 0.877552 1.29434 1.25262 0.919266C1.6277 0.544193 2.13625 0.333328 2.66669 0.333328H5.28648L5.41083 0.337234C5.69891 0.355182 5.98008 0.435529 6.23505 0.572912C6.5265 0.729982 6.77495 0.956567 6.95705 1.23307H6.9564L7.49286 2.02669L7.49676 2.0332L6.94012 2.39973L6.91929 2.41341L7.49676 2.0332C7.55808 2.12632 7.64184 2.20279 7.74025 2.2552C7.83859 2.30757 7.94851 2.33438 8.05992 2.33333H13.3334C13.8638 2.33333 14.3723 2.54419 14.7474 2.91927C15.1225 3.29434 15.3334 3.8029 15.3334 4.33333V11C15.3334 11.5304 15.1225 12.039 14.7474 12.4141C14.3723 12.7891 13.8638 13 13.3334 13H2.66669C2.13625 13 1.6277 12.7891 1.25262 12.4141C0.877552 12.039 0.666687 11.5304 0.666687 11ZM5.84768 1.9733L5.84312 1.96679L6.39976 1.60026L5.84768 1.9733ZM2.00002 11C2.00002 11.1768 2.07031 11.3463 2.19533 11.4713C2.32036 11.5964 2.48988 11.6667 2.66669 11.6667H13.3334C13.5102 11.6667 13.6797 11.5964 13.8047 11.4713C13.9297 11.3463 14 11.1768 14 11V4.33333C14 4.15652 13.9297 3.987 13.8047 3.86197C13.6797 3.73695 13.5102 3.66666 13.3334 3.66666H8.06643V3.66601C7.73427 3.66814 7.40655 3.58845 7.1133 3.43229C6.82027 3.27622 6.57096 3.04932 6.38739 2.77278L5.84768 1.9733L6.41929 1.58658L5.84312 1.96679C5.78246 1.87469 5.69995 1.7991 5.60288 1.74674C5.5301 1.70752 5.45073 1.68207 5.36916 1.67187L5.28648 1.66666H2.66669C2.48988 1.66666 2.32036 1.73695 2.19533 1.86197C2.07031 1.987 2.00002 2.15652 2.00002 2.33333V11Z"
//                                                     fill="#738496"
//                                                 />
//                                             </svg>
//                                         )}
//                                         <Text fontSize="0.875rem" margin={0} fontWeight="500">
//                                             {folder.title ?? folder?.board_title}
//                                         </Text>
//                                     </Flex>
//                                     {folder?.id ? (
//                                         <ZBMenu
//                                             variant="ghost"
//                                             items={[
//                                                 {
//                                                     label: __('Update', 'zenboards'),
//                                                     value: 'update',
//                                                     icon: <LuPencil />,
//                                                     styles: { fontWeight: '500' },
//                                                     onClick: () => {
//                                                         setOpenBoardModal(true)
//                                                         setBoardID(folder?.id)
//                                                     },
//                                                 },
//                                                 {
//                                                     label: __('Copy Link', 'zenboards'),
//                                                     value: 'copy-link',
//                                                     icon: <GoLink />,
//                                                     styles: { fontWeight: '500' },
//                                                     onClick: () => {
//                                                         copyToClipboard(site_url + `/workspace/boards/${folder?.id}`)
//                                                     },
//                                                 },
//                                                 {
//                                                     label: __('Color', 'zenboards'),
//                                                     value: 'color',
//                                                     icon: <TbDroplet />,
//                                                     tag: __('Comming Soon', 'zenboards'),
//                                                     styles: { fontWeight: '500' },
//                                                     disabled: true,
//                                                     onClick: () => {

//                                                     },
//                                                 },
//                                                 {
//                                                     label: __('Favorite', 'zenboards'),
//                                                     value: 'favorite',
//                                                     icon: <FaRegStar />,
//                                                     tag: __('Comming Soon', 'zenboards'),
//                                                     styles: { fontWeight: '500' },
//                                                     disabled: true,
//                                                     onClick: () => {

//                                                     },
//                                                 },
//                                                 {
//                                                     label: __('Duplicate', 'zenboards'),
//                                                     value: 'duplicate',
//                                                     icon: <LuCopy />,
//                                                     tag: __('Comming Soon', 'zenboards'),
//                                                     styles: { fontWeight: '500' },
//                                                     disabled: true,
//                                                     onClick: () => {

//                                                     },
//                                                 },
//                                                 {
//                                                     label: __('Archive', 'zenboards'),
//                                                     value: 'archive',
//                                                     icon: <HiOutlineArchive />,
//                                                     tag: __('Comming Soon', 'zenboards'),
//                                                     styles: { fontWeight: '500' },
//                                                     disabled: true,
//                                                     onClick: () => {
//                                                     },
//                                                 },
//                                                 {
//                                                     label: __('Delete', 'zenboards'),
//                                                     value: 'delete',
//                                                     icon: <FaRegTrashAlt />,
//                                                     styles: {
//                                                         color: 'fg.error',
//                                                         fontWeight: '600',
//                                                         _hover: { bg: 'bg.error', color: 'fg.error' },
//                                                     },
//                                                     onClick: (e) => {
//                                                         dispatch(deleteBoard(folder.id));
//                                                     },
//                                                 },
//                                             ]}
//                                         />
//                                     ) : (
//                                         <ZBMenu
//                                             variant="ghost"
//                                             items={[
//                                                 {
//                                                     label: __('Update', 'zenboards'),
//                                                     value: 'update',
//                                                     icon: <LuPencil />,
//                                                     styles: { fontWeight: '600' },
//                                                     onClick: () => {
//                                                         if (folder?.id) {
//                                                             setProjectId(project.id);
//                                                             setOpenBoardModal(true);
//                                                             return;
//                                                         }
//                                                         setFolderId(folder.id);
//                                                         setOpenFolderModal(true);
//                                                     },
//                                                 },
//                                                 {
//                                                     label: __('Create Board', 'zenboards'),
//                                                     value: 'create',
//                                                     icon: <FaPlus />,
//                                                     styles: { fontWeight: '600' },
//                                                     onClick: () => {
//                                                         setProjectId(project.id);
//                                                         setFolderId(folder.id);
//                                                         setOpenBoardModal(true);
//                                                     },
//                                                 },
//                                                 {
//                                                     label: __('Delete', 'zenboards'),
//                                                     value: 'delete',
//                                                     icon: <FaRegTrashAlt />,
//                                                     styles: {
//                                                         color: 'fg.error',
//                                                         fontWeight: '600',
//                                                         _hover: { bg: 'bg.error', color: 'fg.error' },
//                                                     },
//                                                     onClick: () => {
//                                                         // if (!folder?.id) {
//                                                         //     handleDeleteFolder(folder.id);
//                                                         //     return;
//                                                         // } else {
//                                                         //     handleDeleteFolder(folder.id);
//                                                         //     handleDeleteBoard(folder?.id);
//                                                         // }
// 														console.log({folder})
// 														handleDeleteFolder(folder.project_id);
//                                                     },
//                                                 },
//                                             ]}
//                                         />
//                                     )}

//                                 </Flex>
//                                 {openFolders.includes(folder.id) && boardMap[folder.id]?.length > 0 && (
//                                     <Box ml={4} mt={1}>
//                                         {boardMap[folder.id].map((board) => (
//                                             <Flex key={board.id} justifyContent="space-between" alignItems={'center'} pr={4} _hover={{ bg: 'gray.100' }} borderRadius={2} cursor="pointer"
//                                                 onClick={() => {
//                                                     navigate(`/boards/${board.id}`);
//                                                 }}
//                                             >
//                                                 <Flex
//                                                     alignItems="center"
//                                                     gap={2}
//                                                     padding={2}
//                                                 >
//                                                     <Box padding={1} borderRadius={1} color={board.icon_color}>
//                                                         <TbAlignBoxTopCenter size={20} />
//                                                     </Box>
//                                                     <Text fontSize="0.875rem" margin={0} fontWeight="500">
//                                                         {board.board_title}
//                                                     </Text>
//                                                 </Flex>

//                                                 <ZBMenu
//                                                     variant="ghost"
//                                                     items={[
//                                                         {
//                                                             label: __('Update', 'zenboards'),
//                                                             value: 'update',
//                                                             icon: <LuPencil />,
//                                                             styles: { fontWeight: '500' },
//                                                             onClick: () => {
//                                                             },
//                                                         },
//                                                         {
//                                                             label: __('Copy Link', 'zenboards'),
//                                                             value: 'copy-link',
//                                                             icon: <GoLink />,
//                                                             styles: { fontWeight: '500' },
//                                                             onClick: () => {
                                                                
//                                                             },
//                                                         },
//                                                         {
//                                                             label: __('Color', 'zenboards'),
//                                                             value: 'color',
//                                                             icon: <TbDroplet />,
//                                                             styles: { fontWeight: '500' },
//                                                             onClick: () => {

//                                                             },
//                                                         },
//                                                         {
//                                                             label: __('Favorite', 'zenboards'),
//                                                             value: 'favorite',
//                                                             icon: <FaRegStar />,
//                                                             styles: { fontWeight: '500' },
//                                                             onClick: () => {

//                                                             },
//                                                         },
//                                                         {
//                                                             label: __('Duplicate', 'zenboards'),
//                                                             value: 'duplicate',
//                                                             icon: <LuCopy />,
//                                                             styles: { fontWeight: '500' },
//                                                             onClick: () => {

//                                                             },
//                                                         },
//                                                         {
//                                                             label: __('Archive', 'zenboards'),
//                                                             value: 'archive',
//                                                             icon: <HiOutlineArchive />,
//                                                             styles: { fontWeight: '500' },
//                                                             onClick: () => {

//                                                             },
//                                                         },
//                                                         // {
//                                                         //     label: __('Delete', 'zenboards'),
//                                                         //     value: 'delete',
//                                                         //     icon: <FaRegTrashAlt />,
//                                                         //     styles: {
//                                                         //         color: 'fg.error',
//                                                         //         fontWeight: '600',
//                                                         //         _hover: { bg: 'bg.error', color: 'fg.error' },
//                                                         //     },
//                                                         //     onClick: () => {
//                                                         //         setOpenBoardModal(true)
//                                                         //         setBoardID(board)
//                                                         //     },
//                                                         // },
//                                                     ]}
//                                                 />
//                                             </Flex>
//                                         ))}
//                                     </Box>
//                                 )}
//                             </Box>
//                         )
//                     })}
//                 </Box>
//             )}
//         </>
//     );
// };

// export default FolderMap;



import React from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, Text } from '@chakra-ui/react';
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
    console.log({openProjects});

    const { projectId, folderTitle } = useParams();
    const projects = useSelector(state => state.projects.data);
    const projectFolders = useSelector(state => state.projects.folders);
    // const isProject = projects.find(project => Number(project.id) === Number(projectId));
    // const isFolder = folders.find(
    //     f => Number(f.project_id) === Number(projectId) && f.title === folderTitle
    // );

    const isProject = projects.find(project => Number(project.id) === Number(projectId));

    const IsProjectFolders = projectFolders.filter(
        folder => Number(folder.project_id) === Number(projectId)
    );

    // console.log({ isProject, isFolder }, "/projects/" + isProject?.id + "/folders/" + isFolder?.title);

    return (
        <>
            {openProjects.includes(project.id) && (
                <>
                    {IsProjectFolders.length > 0 && (
                        <ul>
                            {projectFolders.map((folder, index) => (
                                <li key={index}>
                                    <button
                                        onClick={() => {
                                            toggleFolder(folder?.id);
                                            navigate(`/projects/${projectId}/folders/${folder.title}`);
                                        }}
                                    >
                                        {folder.title}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </>
            )}
        </>
    );
};

export default FolderMap;
