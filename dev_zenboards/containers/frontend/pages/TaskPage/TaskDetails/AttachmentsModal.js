import { __ } from '@wordpress/i18n';
import ReactModal from '@ZComponents/Modal/ReactModal';
import { Box, FileUpload, Icon } from "@chakra-ui/react";
import { LuUpload } from "react-icons/lu";

const AttachmentsModal = ({
    isOpen = false,
    onClose = () => { },
    title = __("Attachment", "zenboards"),
    size = 'small',
    onFileUpload = () => { },
}) => {

    return (
        <ReactModal
            isOpen={isOpen}
            onRequestClose={onClose}
            title={title}
            size={size}
            position='top'
   >
            <FileUpload.Root
                maxW="xl"
                alignItems="stretch"
                maxFiles={10}
                onFileChange={({ acceptedFiles }) => {
                    acceptedFiles.forEach((file) => {
                        onFileUpload(file);
                    });
                }}
            >
                <FileUpload.HiddenInput />
                <FileUpload.Dropzone>
                    <Icon size="md" color="fg.muted">
                        <LuUpload />
                    </Icon>
                    <FileUpload.DropzoneContent>
                        <Box>Drag and drop files here</Box>
                        <Box color="fg.muted">.png, .jpg up to 5MB</Box>
                    </FileUpload.DropzoneContent>
                </FileUpload.Dropzone>
                <FileUpload.List />
            </FileUpload.Root>
        </ReactModal>
    );
};

export default AttachmentsModal;