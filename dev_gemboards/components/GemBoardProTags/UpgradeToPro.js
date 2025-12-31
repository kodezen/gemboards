import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Dialog, Flex, Image, Portal, Text } from "@chakra-ui/react"
import { plugin_root_url } from '@GemBoardsUtils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { getSettings } from '@GemBoardsRedux/slices/settingSlice/settingSlice';
import { IoCheckmark } from 'react-icons/io5';
import { upgradeProModal } from '@GemBoardsRedux/slices/upgradeToProSlice/upgradeToProSlice';

const proList = [
    { label: __('Detailed Statistics', 'gemboards') },
    { label: __('Infinite Assignees', 'gemboards') },
    { label: __('Role Management', 'gemboards') },
    { label: __('Activity Tracking', 'gemboards') },
    { label: __('Scrum Management', 'gemboards') },
]

const UpgradeToPro = () => {
    const settings = useSelector((state) => state?.settings?.data);
    const upgradeToPro = useSelector((state) => state.upgradeToPro);
    const dispatch = useDispatch();
    
    useEffect(() => {
        dispatch(getSettings())
    }, []);

	const onRequestClose = () => {
		dispatch(upgradeProModal(false));
	};

    return (
        <Dialog.Root size="lg" open={upgradeToPro?.show_upgrade_modal} onOpenChange={onRequestClose} placement="center" className="gemboards-pro" zIndex="99999">
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Content userSelect="none">
                        <Dialog.Body p={2} display="flex" alignItems="center" flexDirection="row" width="656px">
                            <Flex direction="column" p={6} bg="#0C66E4" borderRadius="4px">
                                <Flex gap={1}>
                                    <img src={settings?.logo} alt={__('logo', 'gemboards')} />
                                    <Text fontSize="16px" fontWeight="500" color="#fff">{settings?.title}</Text>
                                </Flex>
                                <Image
                                    src={plugin_root_url + 'assets/images/upgrade.png'}
                                    alt={__('Upgrade to Pro', 'gemboards')}
                                    margin="38px 0"
                                />
                                <Text fontSize="20px" fontWeight="600" lineHeight="30px" color="#fff" mb="4px">
                                    {__('Unlock all features', 'gemboards')}
                                </Text>
                                <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--gemboards-secondary-color)">
                                    {__('Get unlimited access to all premium', 'gemboards')}
                                    {__('features and elevate your creative', 'gemboards')}
                                </Text>
                            </Flex>

                            <Flex direction="column" p={6} bg="#fff" borderRadius="4px">
                                <Text fontSize="24px" fontWeight="600" lineHeight="32px" color="var(--gemboards-font-black)" mb={2}>
                                    {__('Upgrade to pro to ', 'gemboards')}
                                    {__('access sprint tasks', 'gemboards')}
                                </Text>
                                <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--gemboards-font-color)" mb={6}>
                                    {__('Unlock Advanced Customization and', 'gemboards')}
                                    {__('much more feature', 'gemboards')}
                                </Text>
                                <Button
                                    onClick={() =>
                                        window.open(
                                            'https://gemboards.com/pricing/',
                                            '_blank'
                                        )
                                    }
                                    bg="var(--gemboards-primary-color)"
                                    color="#fff"
                                    width="fit-content"
                                    mb="24px"
                                >
                                    {__('Choose your plan', 'gemboards')}
                                </Button>

                                <Flex gap={3} direction="column">
                                    {proList.map((item, index) => (
                                        <Flex gap={2} key={index}>
                                            <IoCheckmark />
                                            <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--gemboards-font-color)">
                                                {item?.label}
                                            </Text>
                                        </Flex>
                                    ))}
                                </Flex>
                            </Flex>
                        </Dialog.Body>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    );
};

export default UpgradeToPro;
