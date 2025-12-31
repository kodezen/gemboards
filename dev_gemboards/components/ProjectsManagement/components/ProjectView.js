import React from 'react';
import { Box, Button, Flex, HStack, Skeleton, SkeletonCircle, Text } from '@chakra-ui/react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { __ } from "@wordpress/i18n";
import NoData from '@GemBoardsComponents/NoData';
import { CiFolderOn } from 'react-icons/ci';
import { MdOutlineChecklist } from 'react-icons/md';
import BoxView from '@GemBoardsComponents/BoxView/BoxView';
import ComingSoon from '@GemBoardsComponents/ComingSoon';

const ProjectView = () => {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const menu = useSelector(state => state.menu.data);
    const project = menu.find(item => Number(item.id) === Number(projectId))
    const folders = project?.folders ?? [];
    const boards = project?.boards ?? [];

    if (!project) return <HStack gap="5">
        <SkeletonCircle size="5" />
        <Skeleton height="5" />
    </HStack>;

    return (
        <Box bg={project?.background_type === "gradient" ? project?.background : ""} bgImage={project?.background_type === "image" ? `url(${project?.background})`: undefined} height="calc(100vh - 112px)" bgSize="cover" backgroundPosition="center" bgRepeat="no-repeat" pt={project?.description && "16px"}>
            {project?.description ? (
                <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--gemboards-gray-color)" p="0 16px">
                    {project?.description}
                </Text>
            ) : null}

            {folders.length === 0 && boards.length === 0 ? (
                <NoData
                    title={__('No item found!', 'gemboards')}
                    subTitle={__('No folders or boards found for this project.', 'gemboards')}
                />
            ) : (
                <Flex flexWrap="wrap" gap={4} p="16px" width={{ base: "100%", sm: "100%", md: "100%", xl: "1024px" }} margin="0 auto">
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
                        {project?.boards?.length > 0 ? (
                            <>
                                {project?.boards?.map((board, index, array) => (
                                    <Flex key={index} direction="column" alignItems="flex-start" mb={index === array.length - 1 ? 0 : 2}>
                                        <Button
                                            key={board.id}
                                            variant="plain"
                                            minWidth="auto"
                                            height="auto"
                                            p={0}
                                            onClick={() => navigate(`/boards/${board?.id}`)}
                                        >
                                            <MdOutlineChecklist color={board?.color ?? "var(--gemboards-font-black)"} /> {board?.name}
                                        </Button>
                                    </Flex>
                                ))}
                            </>
                        ) : (
                            <Text fontSize="16px" fontWeight="400" color="var(--gemboards-font-color)" mb={4}>
                                {__("No direct boards found under this project", "gemboards")}
                            </Text>
                        )}

                        {project?.folders?.length > 0 && (
                            <Flex direction="column" alignItems="flex-start" gap={2} mt={4}>
                                {project?.folders?.map(folder => {
                                    return (
                                        <React.Fragment key={folder.id} >
                                            <Button
                                                variant="plain"
                                                minWidth="auto"
                                                height="auto"
                                                p={0}
                                                display="flex"
                                                alignItems="center"
                                                onClick={() =>
                                                    navigate(`/projects/${projectId}/folders/${folder?.id}`)
                                                }
                                            >
                                                <CiFolderOn />
                                                {folder?.name}
                                            </Button>

                                            {folder?.boards?.length > 0 ? (
                                                <>
                                                    {folder?.boards?.map((board, idx) => (
                                                        <Flex
                                                            as="button"
                                                            key={idx}
                                                            onClick={() => navigate(`/boards/${board?.id}`)}
                                                            cursor="pointer"
                                                            variant="plain"
                                                            gap={2}
                                                            alignItems="center"
                                                        >
                                                            <MdOutlineChecklist color={board?.color ?? "var(--gemboards-font-black)"} />
                                                            <Text fontSize="14px" fontWeight="400" color="var(--gemboards-font-color)">
                                                                {board?.name}
                                                            </Text>
                                                        </Flex>
                                                    ))}
                                                </>
                                            ) : (
                                                <Text fontSize="14px" fontWeight="400" color="var(--gemboards-font-color)" marginLeft="24px">
                                                    {__("No boards found for this folder.", "gemboards")}
                                                </Text>
                                            )}
                                        </React.Fragment>
                                    );
                                })}
                            </Flex>
                        )}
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
            )}
        </Box>
    );
};

export default ProjectView;
