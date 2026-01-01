import React from 'react';
import { __ } from '@wordpress/i18n';
import { Button, Flex, Text } from '@chakra-ui/react';
import { GoPlus } from 'react-icons/go';
import GemBoardsTooltip from '@GemBoardsComponents/GemBoardsTooltip';
import AttachmentViewer from '@GemBoardsComponents/AttachmentViewer';
import { useFormikContext } from 'formik';

const Attachment = () => {
    const { values } = useFormikContext();

    return (
        <>
            {values?.attachments?.length > 0 && (
                <Flex padding="16px 0" direction="column">
                    <Flex alignItems="center" justifyContent="space-between" mb={4}>
                        <Text fontSize="16px" fontWeight="500" lineHeight="24px">
                            {__("Attachments", "gemboards")}
                        </Text>

                        <GemBoardsTooltip content={__("Upload attachments", "gemboards")} position="left">
                            <Button
                                onClick={() => document.getElementById('fileInput').click()}
                                size="xs"
                                bg="transparent"
                                color="var(--gemboards-font-black)"
                                height="auto"
                                minWidth="auto"
                                padding="8px"
                                border="1px solid var(--gemboards-border-color)"
                            >
                                <GoPlus />
                            </Button>
                        </GemBoardsTooltip>
                    </Flex>

                    {values?.attachments.length > 0 && (
                        <Flex wrap="wrap" gap="8px">
                            {values?.attachments.map((item, i) => (
                                <AttachmentViewer
                                    key={i}
                                    attachment={item}
                                    onRemove={(attachmentID) => {
                                        const payload = {
                                            ...cardData,
                                            attachments: cardData.attachments.filter(item => Number(item.id) !== Number(attachmentID)),
                                        }
                                        // todo: need api for removing attachments
                                        // dispatch(updateCard(payload))
                                        // dispatch(updateCardAttachment(payload))
                                    }}
                                />
                            ))}
                        </Flex>
                    )}
                </Flex>
            )}
        </>
    );
};

export default Attachment;
