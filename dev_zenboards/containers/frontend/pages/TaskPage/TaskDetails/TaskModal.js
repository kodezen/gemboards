import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import Modal from '@ZComponents/Modal/Modal';
import { Avatar, AvatarGroup, Box, Button, Flex, Text, Textarea } from '@chakra-ui/react';
import RightActions from './RightActions';
import { CalenderIcon, EyeIcon, LeftBarIcon, LinkIcon, MenuIcon, ServerIcon, UserRoundMinus } from '../../../../../../assets/StaticIcons';

const TaskModal = ({
    isOpen,
    setIsOpen,
    card
}) => {
    const [isEditingDesc, setIsEditingDesc] = useState(false);
    console.log({ card });
    return (
        <Modal
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            title={__(card.title, "zenboards")}
            size='md'
        >
            <Flex
                gap="24px"
                padding="0 24px 24px 24px"
                alignItems="start"
                width="100%"
            >
                <Flex
                    flexDirection="column"
                    gap="24px"
                    width="900px"
                >
                    {/* Render left content */}

                    {/* Section 1 */}
                    <Flex
                        gap="24px"
                        alignItems="center"
                        justifyContent="start"
                    >
                        <Flex
                            flexDirection="column"
                            gap="8px"
                            alignItems="start"
                        >
                            <Text
                                color="#161A1D"
                                fontSize="14px"
                                fontWeight="600"
                            >
                                {__("Members", "zenboards")}
                            </Text>
                            <DemoAvatars />
                        </Flex>

                        <Flex
                            flexDirection="column"
                            gap="8px"
                            alignItems="start"
                        >
                            <Text
                                color="#161A1D"
                                fontSize="14px"
                                fontWeight="600"
                            >
                                {__("Notification", "zenboards")}
                            </Text>
                            <Button
                                bg="#E0E4E8"
                                borderRadius="4px"
                                display="flex"
                                alignItems="center"
                                gap="8px"
                            >
                                <EyeIcon />
                                <Text
                                    color="#454F59"
                                    fontSize="14px"
                                    fontWeight="600"
                                >
                                    {__("Watching", "zenboards")}
                                </Text>
                            </Button>
                        </Flex>
                    </Flex>

                    {/* Section 2 */}
                    <Flex
                        flexDirection="column"
                        gap="8px"
                    >
                        <Text
                            color="#161A1D"
                            fontSize="14px"
                            fontWeight="600"
                        >
                            {__("Date", "zenboards")}
                        </Text>
                        <Box
                            display="flex"
                            alignItems="center"
                            gap="8px"
                            padding="4px 14px"
                            bg="#E0E4E8"
                            borderRadius="4px"
                            width="fit-content"
                        >
                            <CalenderIcon />
                            <Text
                                color="#161A1D"
                                fontSize="14px"
                                fontWeight="600"
                            >
                                {__("Jun 4, 2025 - Jun 10, 2025, 11:45 PM", "zenboards")}
                            </Text>
                        </Box>
                    </Flex>

                    {/* Section 3 */}
                    <Flex flexDirection="column" gap="8px">
                        <Flex alignItems="center" justifyContent="space-between">
                            <Flex gap="8px" alignItems="center">
                                <LeftBarIcon />
                                <Text
                                    color="#161A1D"
                                    fontSize="14px"
                                    fontWeight="600"
                                >
                                    {__("Description", "zenboards")}
                                </Text>
                            </Flex>
                            {!isEditingDesc && <Button boxShadow="0px 0px 0px 1px var(--gray-muted, #CBD1D7) inset" borderRadius="4px" color="#454F59" bg="#F1F2F4" onClick={() => setIsEditingDesc(true)}>{__("Edit", "zenboards")}</Button>}
                            {isEditingDesc && <Button borderRadius="4px" color="#FFFFFF" bg="var(--zenboards-primary-color)" onClick={() => setIsEditingDesc(true)}>{__("Save", "zenboards")}</Button>}
                        </Flex>
                        {isEditingDesc ? (
                            <Textarea
                                placeholder="Add more detailed description..."
                                name='task_description'
                                onBlur={(e) => {
                                    console.log({ e });
                                    setIsEditingDesc(false)
                                }}
                            />
                        ) : (
                            <Text fontSize="14px" color="#454F59" fontWeight="400" width="100%">
                                {__("Thumbnail Content : How to Easily Reset Your Password on Academy LMS?", "zenboards")}
                            </Text>)}
                    </Flex>
                </Flex>

                <Flex
                    flexDirection="column"
                    gap="12px"
                    width="200px"
                >
                    {/* Render right content */}
                    <RightActions items={[
                        {
                            icon: <UserRoundMinus />,
                            label: "Leave",
                            action: () => { }
                        },
                        {
                            icon: <CalenderIcon />,
                            label: "Set Dates",
                            action: () => { }
                        },
                        {
                            icon: <LinkIcon />,
                            label: "Attachment",
                            action: () => { }
                        },
                        {
                            icon: <MenuIcon />,
                            label: "Checklist",
                            action: () => { }
                        },
                        {
                            icon: <ServerIcon />,
                            label: "Custom Fields",
                            action: () => { }
                        },
                    ]} />
                </Flex>

            </Flex>

        </Modal>
    );
};

export default TaskModal;




const DemoAvatars = () => {
    return (
        <AvatarGroup gap="0" spaceX="-3" size="xs">
            <Avatar.Root>
                <Avatar.Fallback name="Uchiha Sasuke" />
                <Avatar.Image src="https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd" />
            </Avatar.Root>

            <Avatar.Root>
                <Avatar.Fallback name="Baki Ani" />
                <Avatar.Image src="https://cdn.myanimelist.net/r/84x124/images/characters/7/284129.webp?s=a8998bf668767de58b33740886ca571c" />
            </Avatar.Root>

            <Avatar.Root>
                <Avatar.Fallback name="Uchiha Chan" />
                <Avatar.Image src="https://cdn.myanimelist.net/r/84x124/images/characters/9/105421.webp?s=269ff1b2bb9abe3ac1bc443d3a76e863" />
            </Avatar.Root>
            <Avatar.Root variant="solid">
                <Avatar.Fallback>+3</Avatar.Fallback>
            </Avatar.Root>
        </AvatarGroup>
    )
}