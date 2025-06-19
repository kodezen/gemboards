import React from 'react';
import { __ } from '@wordpress/i18n';
import { Avatar, AvatarGroup, Box, Button, Flex, Tag, Text } from '@chakra-ui/react';
import { useDispatch } from 'react-redux';
import { deleteBoard } from '@ZRedux/slices/BoardSlice/BoardSlice';
import ZMenu from '@ZComponents/Menu';

const BoardCard = ({
    tag = __('Kanaban', 'zenboards'),
    title = __('Design Team', 'zenboards'),
    description = __('Lorem ipsum dolor', 'zenboards'),
    onClick = () => { },
    memberLimit = 100,
    memberCount = 10,
    id = 0,
    setId = () => { },
    setOpenDrawer = () => { }
}) => {
    const dispatch = useDispatch();

    const handleDelete = (ID) => {
        dispatch(deleteBoard(ID))
    }

    return (
        <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            borderRadius="4px"
            boxShadow='var(--zenboards-box-shadow)'
            onClick={onClick}
            width="336px"
            cursor="pointer"
            border="1px solid #CBD1D7"
        >
            <Box
                display="flex"
                flexDirection="row"
                alignItems="start"
                justifyContent="space-between"
                w="100%"
                padding="16px"
            >
                <Box
                    display="flex"
                    flexDirection="column"
                    alignItems="flex-start"
                    gap="4px"
                >
                    <Text
                        color="Var(--zenboards-text-color)"
                        fontSize="20px"
                        fontWeight="500"
                    >{title}</Text>
                    <Text
                        color="gray.500"
                        fontSize="14px"
                        fontWeight="400"
                    >{description}</Text>
                </Box>
                <Flex
                gap="8px"
                alignItems="center"
                onClick={(e) => e.stopPropagation()}
                >
                    <Tag.Root
                        bg="#B270DB"
                        variant="subtle"
                    >
                        <Tag.Label
                            color="#FFF"
                            fontSize="12px"
                            fontWeight="400"
                        >{tag}</Tag.Label>
                    </Tag.Root>

                    <ZMenu
                        items={[
                            {
                                label: __('Update', 'zenboards'),
                                value: 'update',
                                styles: {
                                    fontWeight: '600',
                                },
                                onClick: () => {
                                    setId(id)
                                    setOpenDrawer(true)
                                }
                            },
                            {
                                label: __('Delete', 'zenboards'),
                                value: 'delete',
                                styles: {
                                    color: 'fg.error',
                                    fontWeight: '600',
                                    _hover: {
                                        bg: 'bg.error',
                                        color: 'fg.error',
                                    },
                                },
                                onClick: () => handleDelete(id)
                            },
                        ]}

                    />
                </Flex>

                {/* make those button in a dropdown letter */}
                {/* <Box onClick={(e) => e.stopPropagation()}>
                    <Button
                        variant="solid"
                        bg="#B270DB"
                        borderRadius="4px"
                        size="xs"
                        onClick={() => handleDelete(id)}
                    >
                        Delete
                    </Button>
                    <Button
                        variant="solid"
                        bg="#B270DB"
                        borderRadius="4px"
                        size="xs"
                        onClick={() => {
                            setId(id)
                            setOpenDrawer(true)
                        }}
                    >
                        Update
                    </Button>
                </Box> */}
            </Box>
            <Box
                display="flex"
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between"
                w="100%"
                padding="8px 16px"
                borderTop="1px solid #CBD1D7"
            >
                {/* Replace with actual avatars */}
                <DemoAvatars />

                <Text fontSize="16px" fontWeight="500" color="gray.800">{memberCount} / {memberLimit}</Text>
            </Box>
        </Box>
    );
};

export default BoardCard;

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
