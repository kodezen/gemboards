import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Dialog, Flex, Image, Portal, Text } from "@chakra-ui/react"
import { plugin_root_url } from '@ZBUtils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { getSettings } from '@ZBRedux/slices/settingSlice/settingSlice';
import { IoCheckmark } from 'react-icons/io5';
import { upgradeProModal } from '@ZBRedux/slices/upgradeToProSlice/upgradeToProSlice';

const proList = [
    { label: __('Detailed Statistics', 'zenboards') },
    { label: __('Infinite Assignees', 'zenboards') },
    { label: __('Role Management', 'zenboards') },
    { label: __('Activity Tracking', 'zenboards') },
    { label: __('Scrum Management', 'zenboards') },
]

const UpgradeToPro = () => {
    const settings = useSelector((state) => state?.settings?.data);
    const upgradeToPro = useSelector((state) => state.upgradeToPro);
    const dispatch = useDispatch();
    
    useEffect(() => {
        if(!settings) {
            dispatch(getSettings())
        }
    }, [settings]);

	const onRequestClose = () => {
		dispatch(upgradeProModal(false));
	};

    return (
        <Dialog.Root size="lg" open={upgradeToPro?.show_upgrade_modal} onOpenChange={onRequestClose} placement="center" className="zenboards-pro" zIndex="99999">
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Content userSelect="none">
                        <Dialog.Body p={2} display="flex" alignItems="center" flexDirection="row" width="656px">
                            <Flex direction="column" p={6} bg="#0C66E4" borderRadius="4px">
                                <Flex gap={1}>
                                    <img src={settings?.logo} alt={__('logo', 'zenboards')} />
                                    <Text fontSize="16px" fontWeight="500" color="#fff">{settings?.title}</Text>
                                </Flex>
                                <Image
                                    src={plugin_root_url + 'assets/images/upgrade.png'}
                                    alt={__('Upgrade to Pro', 'zenboards')}
                                    margin="38px 0"
                                />
                                <Text fontSize="20px" fontWeight="600" lineHeight="30px" color="#fff" mb="4px">
                                    {__('Unlock all features', 'zenboards')}
                                </Text>
                                <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--zenboards-secondary-color)">
                                    {__('Get unlimited access to all premium', 'zenboards')}
                                    {__('features and elevate your creative', 'zenboards')}
                                </Text>
                            </Flex>

                            <Flex direction="column" p={6} bg="#fff" borderRadius="4px">
                                <Text fontSize="24px" fontWeight="600" lineHeight="32px" color="var(--zenboards-font-black)" mb={2}>
                                    {__('Upgrade to pro to ', 'zenboards')}
                                    {__('access sprint tasks', 'zenboards')}
                                </Text>
                                <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--zenboards-font-color)" mb={6}>
                                    {__('Unlock Advanced Customization and', 'zenboards')}
                                    {__('much more feature', 'zenboards')}
                                </Text>
                                <Button
                                    onClick={() =>
                                        window.open(
                                            'https://zenboards.pro/pricing/',
                                            '_blank'
                                        )
                                    }
                                    bg="var(--zenboards-primary-color)"
                                    color="#fff"
                                    width="fit-content"
                                    mb="24px"
                                >
                                    {__('Choose your plan', 'zenboards')}
                                </Button>

                                <Flex gap={3} direction="column">
                                    {proList.map((item, index) => (
                                        <Flex gap={2} key={index}>
                                            <IoCheckmark />
                                            <Text fontSize="14px" fontWeight="400" lineHeight="20px" color="var(--zenboards-font-color)">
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
