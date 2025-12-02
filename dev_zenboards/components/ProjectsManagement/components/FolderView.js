import React, { useEffect, useState } from 'react';
import { Button, Flex, Text } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { __ } from "@wordpress/i18n";
import MarketingTag from '@ZBComponents/MarketingTag';
import NoData from '@ZBComponents/NoData';
import { MdOutlineChecklist } from 'react-icons/md';
import BoxView from '@ZBComponents/BoxView/BoxView';
import ComingSoon from '@ZBComponents/ComingSoon';
import UpgradeToPro from '@ZBComponents/ZBProTags/UpgradeToPro';
import { is_pro } from '@ZBUtils/helper';
import { upgradeProModal } from '@ZBRedux/slices/upgradeToProSlice/upgradeToProSlice';
import UpgradeToProBox from '@ZBComponents/ZBProTags/UpgradeToProBox';

const FolderView = () => {
    const { projectId, folderId } = useParams();
    const projects = useSelector(state => state.projects.data);
    const folders = useSelector(state => state.projects.folders);
    const isUpgradeModalOpen = useSelector(state => state.upgradeToPro?.show_upgrade_modal || false);
    const boards = useSelector(state => state.boards.data || []);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    if (!is_pro) {
        useEffect(() => {
            dispatch(upgradeProModal(true));
        }, []);

        if (!isUpgradeModalOpen) {
            return <UpgradeToProBox />;
        }

        return null;
    }

    const currentFolder = folders?.find(
        folder =>
            Number(folder.project_id) === Number(projectId) &&
            Number(folder.id) === Number(folderId)
    );

    if (!currentFolder) return <Text fontSize="16px" fontWeight="400" color="var(--zenboards-font-color)">{__("Folder not found.", "zenboards")}</Text>;

    const folderBoards = boards.filter(
        board =>
            Number(board.project_id) === Number(projectId) &&
            Number(board.folder_id) === Number(currentFolder.id)
    );

    return (
        <>
            {folderBoards.length > 0 ? (
                <Flex flexWrap="wrap" gap={4} p={4} width={{ base: "100%", sm: "100%", md: "100%", xl: "1024px" }} margin="0 auto">
                    <BoxView title={__("Recently open", "zenboards")}>
                        <Flex
                            flexDirection='column'
                            justifyContent='center'
                            alignItems='center'
                            padding='24px 16px'
                            height='100%'
                        >
                            <ComingSoon />
                        </Flex>
                    </BoxView>

                    <BoxView title={__("Bookmark", "zenboards")}>
                        <Flex
                            flexDirection='column'
                            justifyContent='center'
                            alignItems='center'
                            padding='24px 16px'
                            height='100%'
                        >
                            <ComingSoon />
                        </Flex>
                    </BoxView>

                    <BoxView title={__("List", "zenboards")}>
                        {folderBoards.map((board, index) => (
                            <Flex direction="column" alignItems="flex-start" gap={2} key={index}>
                                <Button
                                    key={index}
                                    variant="plain"
                                    minWidth="auto"
                                    height="auto"
                                    p={0}
                                    _hover={{ bg: "var(--zenboards-secondary-color)" }}
                                    onClick={() =>
                                        navigate(`/boards/${board.id}`)
                                    }
                                >
                                    <MdOutlineChecklist /> {board?.title}
                                </Button>
                            </Flex>
                        ))}
                    </BoxView>

                    <BoxView title={__("Status overview", "zenboards")}>
                        <Flex
                            flexDirection='column'
                            justifyContent='center'
                            alignItems='center'
                            padding='24px 16px'
                            height='100%'
                        >
                            <ComingSoon />
                        </Flex>
                    </BoxView>
                </Flex>
            ) : (
                <NoData
                    title={__('No item found!', 'zenboards')}
                    subTitle={__('No boards found for this folder.', 'zenboards')}
                />
            )}
        </>
    );
};

export default FolderView;
