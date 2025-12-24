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
    lineHeight = '20px',
    fontWeight = '600',
    color = 'var(--gemboards-text-color)',
    width = 'auto',
    bg = 'transparent',
    inputBg,
    inputOutline = '1px solid var(--gemboards-primary-color)',
    isSubmitting = false,
    disabled = false,
    showControls = true,
    minHeight = 'unset',
    cancelButtonProps = {},
    submitButtonProps = {},
    editableProps = {},
    inputProps = {},
    previewProps = {},
    hoveredBg,
    margin,
    padding,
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
            lineHeight={lineHeight}
            color={color}
            width={width}
            bg={bg}
            minHeight="auto"
            margin={margin}
            padding={padding}
            gap="0px"
            _hover={{ bg: hoveredBg ?? "transparent" }}
            disabled={disabled}
            {...editableProps}
            {...restProps}
        >
            <Editable.Preview minHeight="auto" {...previewProps} _hover={{ bg: hoveredBg ?? "transparent" }} />
            <Editable.Input
                // minHeight={minHeight}
                // minHeight="auto"
                outline={inputOutline}
                bg={inputBg}
                _hover={{ bg: "transparent" }}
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
