import React, { useEffect, useState } from 'react';
import { Box, Button, Flex, Text } from '@chakra-ui/react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { __ } from "@wordpress/i18n";
import MarketingTag from '@GemBoardsComponents/MarketingTag';
import NoData from '@GemBoardsComponents/NoData';
import { MdOutlineChecklist } from 'react-icons/md';
import BoxView from '@GemBoardsComponents/BoxView/BoxView';
import ComingSoon from '@GemBoardsComponents/ComingSoon';
import UpgradeToPro from '@GemBoardsComponents/GemBoardProTags/UpgradeToPro';
import { is_pro } from '@GemBoardsUtils/helper';
import { upgradeProModal } from '@GemBoardsRedux/slices/upgradeToProSlice/upgradeToProSlice';
import UpgradeToProBox from '@GemBoardsComponents/GemBoardProTags/UpgradeToProBox';
import { getFolder } from '@GemBoardsRedux/slices/projectSlice/folderActions';

const FolderView = () => {
    const { projectId, folderId } = useParams();
    const menu = useSelector(state => state.menu.data);
    const project = menu.find(item => Number(item.id) === Number(projectId))
    const isUpgradeModalOpen = useSelector(state => state.upgradeToPro?.show_upgrade_modal || false);
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const folder = menu.find(item => Number(item.id) === Number(projectId))?.folders?.find(item => Number(item.id) === Number(folderId) && item);

    if (!is_pro) {
        useEffect(() => {
            dispatch(upgradeProModal(true));
        }, []);

        if (!isUpgradeModalOpen) {
            return <UpgradeToProBox />;
        }

        return null;
    }

    if (!folder) return <Text fontSize="16px" fontWeight="400" color="var(--gemboards-font-color)">{__("Folder not found.", "gemboards")}</Text>;

    return (
        <Box bg={project?.background_type === "gradient" ? project?.background : ""} bgImage={project?.background_type === "image" ? `url(${project?.background})`: undefined} height="calc(100vh - 112px)" bgSize="cover" backgroundPosition="center" bgRepeat="no-repeat">
            {folder ? (
                <Flex flexWrap="wrap" gap={4} p={4} width={{ base: "100%", sm: "100%", md: "100%", xl: "1024px" }} margin="0 auto">
                    <BoxView title={__("Recently open", "gemboards")}>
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

                    <BoxView title={__("Bookmark", "gemboards")}>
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

                    <BoxView title={__("List", "gemboards")}>
                        <Flex direction="column" alignItems="flex-start" gap={2}>
                            {folder?.boards?.length > 0 ? folder?.boards?.map((board, index) => (
                                <Button
                                    key={index}
                                    variant="plain"
                                    minWidth="auto"
                                    height="auto"
                                    display="flex"
                                    alignItems="center"
                                    p={0}
                                    onClick={() =>
                                        navigate(`/boards/${board.id}`)
                                    }
                                >
                                    <MdOutlineChecklist color={board?.color ?? "var(--gemboards-font-black)"} /> {board?.name}
                                </Button>
                            )) : (
                                <NoData
                                    title={__('No item found!', 'gemboards')}
                                    subTitle={__('No boards found for this folder.', 'gemboards')}
                                />
                            )}
                        </Flex>
                    </BoxView>

                    <BoxView title={__("Status overview", "gemboards")}>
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
                    title={__('No item found!', 'gemboards')}
                    subTitle={__('No boards found for this folder.', 'gemboards')}
                />
            )}
        </Box>
    );
};

export default FolderView;
