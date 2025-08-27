import React, { useState } from 'react';
import { Editable, EditablePreview, IconButton } from '@chakra-ui/react';
import { RiCloseLargeLine } from "react-icons/ri";
import { IoMdCheckmark } from "react-icons/io";

const ZBEditableText = ({
    value = '',
    placeholder = 'Click to edit',
    onValueChange,
    onSubmit,
    fontSize = '14px',
    fontWeight = '600',
    color = 'var(--zenboards-text-color)',
    width = 'auto',
    bg = 'transparent',
    inputBg,
    inputOutline = '1px solid var(--zenboards-primary-color)',
    isSubmitting = false,
    disabled = false,
    showControls = true,
    minHeight = 'unset',
    cancelButtonProps = {},
    submitButtonProps = {},
    editableProps = {},
    inputProps = {},
    previewProps = {},
    ...restProps
}) => {
    const [isValueChanged, setIsValueChanged] = useState(true);

    const handleValueChange = (details) => {
        setIsValueChanged(false);
        onValueChange?.(details);
    };

    const handleSubmit = () => {
        if (onSubmit && !isValueChanged) {
            onSubmit();
            setIsValueChanged(true);
        }
    };

    const handleCancel = () => {
        setIsValueChanged(true);
    };

    return (
        <Editable.Root
            value={value}
            onValueChange={handleValueChange}
            placeholder={placeholder}
            fontSize={fontSize}
            fontWeight={fontWeight}
            color={color}
            width={width}
            bg={bg}
            disabled={disabled}
            {...editableProps}
            {...restProps}
        >
            <EditablePreview {...previewProps} />
            <Editable.Input
                minHeight={minHeight}
                outline={inputOutline}
                bg={inputBg}
                {...inputProps}
            />

            {showControls && (
                <Editable.Control>
                    <Editable.CancelTrigger asChild>
                        <IconButton
                            variant="outline"
                            padding="4px"
                            height="unset"
                            minWidth="unset"
                            onClick={handleCancel}
                            {...cancelButtonProps}
                        >
                            <RiCloseLargeLine />
                        </IconButton>
                    </Editable.CancelTrigger>

                    <Editable.SubmitTrigger asChild>
                        <IconButton
                            variant="outline"
                            padding="4px"
                            height="unset"
                            minWidth="unset"
                            onClick={handleSubmit}
                            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                            loading={isSubmitting}
                            disabled={isValueChanged || disabled}
                            {...submitButtonProps}
                        >
                            <IoMdCheckmark />
                        </IconButton>
                    </Editable.SubmitTrigger>
                </Editable.Control>
            )}
        </Editable.Root>
    );
};

export default ZBEditableText;
