import React, { useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { Button, CloseButton, Dialog, Portal, Text } from "@chakra-ui/react"
import { plugin_root_url } from '@ZBUtils/helper';
import { useDispatch, useSelector } from 'react-redux';
import { getSettings } from '@ZBRedux/slices/settingSlice/settingSlice';

const UpgradeToPro = ({ open, onOpenChange }) => {
    const settings = useSelector((state) => state?.settings?.data);
    console.log({ settings });
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(getSettings())
    }, []);

    return (
        <Dialog.Root size={{ mdDown: "full", md: "lg" }} open={open} onOpenChange={(e) => onOpenChange(e.open)} placement="center">
            <Portal>
                <Dialog.Backdrop />
                <Dialog.Positioner>
                    <Dialog.Content userSelect="none">
                        <Dialog.Header alignItems="center">
                            <img src={settings?.logo} alt={__('logo', 'academy')} />
                            <Dialog.Title fontSize="16px">{settings?.title}</Dialog.Title>
                        </Dialog.Header>
                        <Dialog.Body p={6} display="flex" alignItems="center" flexDirection="column">
                            <img
                                src={plugin_root_url + 'assets/images/Rocket.svg'}
                                alt={__('Upgrade to Pro', 'academy')}
                            />

                            <Text m="16px 24px" fontSize="16px" textAlign="center">
                                {__('You must upgrade to the', 'academy')}{' '}
                                <Text as="span" color="var(--zenboards-primary-color)" fontWeight="500">{__('Premium Version', 'academy')}</Text> <br />{' '}
                                {__(' to utilize this feature', 'academy')}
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
                            >
                                {__('Upgrade to Premium', 'academy')}
                            </Button>
                        </Dialog.Body>
                        <Dialog.CloseTrigger asChild>
                            <CloseButton size="sm" top="16px" right="16px" />
                        </Dialog.CloseTrigger>
                    </Dialog.Content>
                </Dialog.Positioner>
            </Portal>
        </Dialog.Root>
    );
};

export default UpgradeToPro;
