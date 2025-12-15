import React from 'react';
import {
    Button,
    CloseButton,
    Dialog,
    Portal,
    Spinner,
} from "@chakra-ui/react"
import { cancelBtn, createBtn, primaryBtn, xCloseBtn } from '../../../assets/scss/chakra';
import { Form, Formik } from 'formik';
import { __ } from '@wordpress/i18n';
import ZenBoardsTooltip from '@ZBComponents/ZenBoardsTooltip';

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
    disableSubmit = () => false,
    disableContent,
}) => {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange} key={key} size={size} placement={placement} closeOnInteractOutside={closeOnInteractOutside} classNames={suffix}>
            <Formik {...formik}>
                {({ isSubmitting, submitForm, values }) => (
                    <Form onSubmit={submitForm}>
                        <Portal>
                            {backdrop && <Dialog.Backdrop />}
                            <Dialog.Positioner>
                                <Dialog.Content>
                                    <Dialog.Header borderBottom="1px solid var(--zenboards-border-color)" p="18px 24px">
                                        <Dialog.Title fontSize="18px" fontWeight="600" lineHeight="28px" color="var(--zenboards-font-black)">{label}</Dialog.Title>
                                    </Dialog.Header>

                                    <Dialog.Body p={bodyPadding}>
                                        {children}
                                    </Dialog.Body>

                                    {footer && (
                                        <Dialog.Footer borderTop="1px solid var(--zenboards-border-color)" p="16px 24px">
                                            <Dialog.ActionTrigger asChild>
                                                <Button {...cancelBtn}>{__('Cancel', 'zenboards')}</Button>
                                            </Dialog.ActionTrigger>

                                            {disableSubmit(values) ? (
                                                <ZenBoardsTooltip
                                                    content={disableContent}
                                                    suffix='disable'
                                                    showDelay={0}
                                                    delay={0}
                                                >
                                                    <Button {...createBtn} type="submit" loading={isSubmitting} {...primaryBtn} disabled={isSubmitting || disableSubmit(values)} onClick={submitForm}>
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
                                                </ZenBoardsTooltip>
                                            ) : (
                                                <Button {...createBtn} type="submit" loading={isSubmitting} {...primaryBtn} disabled={isSubmitting || disableSubmit(values)} onClick={submitForm}>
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
                                            )}
                                        </Dialog.Footer>
                                    )}

                                    <Dialog.CloseTrigger asChild top="16px" right="16px">
                                        <CloseButton {...xCloseBtn} />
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
