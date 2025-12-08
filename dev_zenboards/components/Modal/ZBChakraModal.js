import React from 'react';
import {
    Button,
    CloseButton,
    Dialog,
    Portal,
    Spinner,
} from "@chakra-ui/react"
import { primaryBtn } from '../../../assets/scss/chakra';
import { Form, Formik } from 'formik';
import { __ } from '@wordpress/i18n';

const ZBChakraModal = ({
    key,
    open,
    onOpenChange,
    size,
    backdrop = true,
    placement = "center",
    closeOnInteractOutside = false,
    label,
    children,
    bodyPadding = "24px",
    suffix,
    footer = true,
    formik = {},
    submitButtonLabel = __('Update', 'zenboards'),
}) => {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange} key={key} size={size} placement={placement} closeOnInteractOutside={closeOnInteractOutside} classNames={suffix}>
            <Formik {...formik}>
                {({ isSubmitting, submitForm }) => (
                    <Form onSubmit={submitForm}>
                        {console.log({ formik })}
                        <Portal>
                            {backdrop && <Dialog.Backdrop />}
                            <Dialog.Positioner>
                                <Dialog.Content>
                                    <Dialog.Header borderBottom="1px solid var(--zenboards-border-color)">
                                        <Dialog.Title fontSize="18px" fontWeight="600" lineHeight="20px" color="var(--zenboards-font-black)">{label}</Dialog.Title>
                                    </Dialog.Header>

                                    <Dialog.Body p={bodyPadding}>
                                        {children}
                                    </Dialog.Body>

                                    {footer && (
                                        <Dialog.Footer borderTop="1px solid var(--zenboards-border-color)" p="16px 24px">
                                            <Dialog.ActionTrigger asChild>
                                                <Button variant="outline">{__('Cancel', 'zenboards')}</Button>
                                            </Dialog.ActionTrigger>

                                            <Button type="submit" loading={isSubmitting} {...primaryBtn} disabled={isSubmitting} onClick={submitForm}>
                                                {isSubmitting ? (
                                                    <>
                                                        <Spinner
                                                            color="var(--zenboards-primary-color)"
                                                            css={{ "--spinner-track-color": "var(--zenboards-secondary-color)" }}
                                                        />

                                                        {submitButtonLabel}
                                                    </>
                                                ) : submitButtonLabel}
                                            </Button>
                                        </Dialog.Footer>
                                    )}

                                    <Dialog.CloseTrigger asChild top="12px" right="16px">
                                        <CloseButton size="sm" />
                                    </Dialog.CloseTrigger>
                                </Dialog.Content>
                            </Dialog.Positioner>
                        </Portal>
                    </Form>
                )}
            </Formik>
        </Dialog.Root>
    );
};

export default ZBChakraModal;
