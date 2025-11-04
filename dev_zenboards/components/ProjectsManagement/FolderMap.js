import React, { useMemo, useCallback } from 'react';
import { __ } from '@wordpress/i18n';
import { Box, Flex, Text } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import ZBMenu from '@ZBComponents/Chakra/ZBMenu';
import { deleteBoard } from '@ZBRedux/slices/BoardSlice/BoardSlice';
import { deleteFolder } from '@ZBRedux/slices/projectSlice/folderActions';
import { copyToClipboard, site_url } from '@ZBUtils/helper';

//icons
import { GoLink } from 'react-icons/go';
import { TbAlignBoxTopCenter, TbDroplet } from 'react-icons/tb';
import { LuCopy, LuPencil } from 'react-icons/lu';
import { FaPlus, FaRegStar } from 'react-icons/fa6';
import { HiOutlineArchive } from 'react-icons/hi';
import { FaRegTrashAlt } from 'react-icons/fa';
import { folderIcon } from '../../../assets/staticIcons';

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
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const { folders } = useSelector((state) => state.projects);
	const {data: kanabanBoards, scrumBoards} = useSelector((state) => state.boards);
	const boards = [...kanabanBoards, ...scrumBoards];

    const { folderMap, boardMap } = useMemo(() => {
        const folderMap = folders.reduce((acc, folder) => {
            (acc[folder.project_id] ||= []).push(folder);
            return acc;
        }, {});

        const boardMap = {};
        const boardsWithoutFolders = [];

        boards.forEach((board) => {
            if (board.folder_id) {
                (boardMap[board.folder_id] ||= []).push(board);
            } else {
                boardsWithoutFolders.push(board);
            }
        });

        boardsWithoutFolders.forEach((b) => {
            (folderMap[b.project_id] ||= []).push(b);
        });

        return { folderMap, boardMap };
    }, [folders, boards]);

	const handleDeleteFolder = useCallback(
		async (folderId) => {
			const boardsInFolder = boardMap[folderId] || [];
			if (boardsInFolder.length > 0) {
				await Promise.all(
					boardsInFolder.map((b) => dispatch(deleteBoard(b.board_id)))
				);
			}
			dispatch(deleteFolder(folderId));
		},
		[boardMap, dispatch]
	);

	const handleBoardDelete = useCallback(
		(id) => dispatch(deleteBoard(id)),
		[dispatch]
	);

	const getBoardMenu = useCallback(
		(board) => [
			{
				label: __('Update', 'zenboards'),
				icon: <LuPencil />,
				onClick: () => {
					setOpenBoardModal(true);
					setBoardID(board.id);
				},
			},
			{
				label: __('Copy Link', 'zenboards'),
				icon: <GoLink />,
				onClick: () =>
					copyToClipboard(`${site_url}/workspace/boards/${board.id}`),
			},
			{
				label: __('Color', 'zenboards'),
				icon: <TbDroplet />,
				tag: __('Coming Soon', 'zenboards'),
				disabled: true,
			},
			{
				label: __('Favorite', 'zenboards'),
				icon: <FaRegStar />,
				tag: __('Coming Soon', 'zenboards'),
				disabled: true,
			},
			{
				label: __('Duplicate', 'zenboards'),
				icon: <LuCopy />,
				tag: __('Coming Soon', 'zenboards'),
				disabled: true,
			},
			{
				label: __('Archive', 'zenboards'),
				icon: <HiOutlineArchive />,
				tag: __('Coming Soon', 'zenboards'),
				disabled: true,
			},
			{
				label: __('Delete', 'zenboards'),
				icon: <FaRegTrashAlt />,
				styles: { color: 'fg.error', fontWeight: '600' },
				onClick: () => handleBoardDelete(board.id),
			},
		],
		[handleBoardDelete, setBoardID, setOpenBoardModal]
	);

	const getFolderMenu = useCallback(
		(folder) => [
			{
				label: __('Update', 'zenboards'),
				icon: <LuPencil />,
				onClick: () => {
					if (folder?.board_id) {
						setProjectId(project.id);
						setOpenBoardModal(true);
					} else {
						setFolderId(folder.id);
						setOpenFolderModal(true);
					}
				},
			},
			{
				label: __('Create Board', 'zenboards'),
				icon: <FaPlus />,
				onClick: () => {
					setProjectId(project.id);
					setFolderId(folder.id);
					setOpenBoardModal(true);
				},
			},
			{
				label: __('Delete', 'zenboards'),
				icon: <FaRegTrashAlt />,
				styles: { color: 'fg.error', fontWeight: '600' },
				onClick: () => handleDeleteFolder(folder.id),
			},
		],
		[ project.id, setFolderId, setOpenFolderModal, setProjectId, setOpenBoardModal, handleDeleteFolder ]
	);

	return (
		openProjects.includes(project.id) &&
		folderMap[project.id]?.length > 0 && (
			<Box ml={6} mt={1}>
				{folderMap[project.id].map((folder) => {
                    const isBoard = folder?.board_type;
					const boardsInFolder = boardMap[folder.id] || [];
                    
					return (
                        <Box key={folder.id || folder.board_id}>
							<Flex
								justifyContent="space-between"
								alignItems="center"
								pr={4}
								_hover={{ bg: 'gray.100' }}
								borderRadius={2}
								onClick={(e) => {
									e.stopPropagation();
									e.preventDefault();
									isBoard
										? navigate(`/boards/${folder.id}`)
										: toggleFolder(folder.id);
								}}
							>
								<Flex alignItems="center" gap={2} p={2} cursor="pointer">
									<Box p={1} borderRadius={1} color={folder?.icon_color}>
										{isBoard ? (
											<TbAlignBoxTopCenter size={20} />
										) : (folderIcon())}
									</Box>
									<Text fontSize="0.875rem" fontWeight="500">
										{folder.title ?? folder?.board_title}
									</Text>
								</Flex>
								<ZBMenu
									variant="ghost"
									items={isBoard ? getBoardMenu(folder) : getFolderMenu(folder)}
								/>
							</Flex>

							{openFolders.includes(folder.id) && boardsInFolder.length > 0 && (
								<Box ml={4} mt={1}>
									{boardsInFolder.map((board) => (
										<Flex
											key={board.id}
											justifyContent="space-between"
											alignItems="center"
											pr={4}
											_hover={{ bg: 'gray.100' }}
											borderRadius={2}
											cursor="pointer"
											onClick={() => navigate(`/boards/${board.id}`)}
										>
											<Flex alignItems="center" gap={2} p={2}>
												<Box p={1} borderRadius={1} color={board.icon_color}>
													<TbAlignBoxTopCenter size={20} />
												</Box>
												<Text fontSize="0.875rem" fontWeight="500">
													{board.board_title}
												</Text>
											</Flex>
											<ZBMenu variant="ghost" items={getBoardMenu(board)} />
										</Flex>
									))}
								</Box>
							)}
						</Box>
					);
				})}
			</Box>
		)
	);
};

export default FolderMap;