import React, { useRef, useEffect } from "react";
import { Textarea } from "@chakra-ui/react";
import { __ } from '@wordpress/i18n';
import { commonInput } from "../../../assets/scss/chakra";

const ResizeAbleTextArea = ({
    minRows = 1,
    height = "",
    maxHeight = "200px",
    resize = "none",
    placeholder = __('Comment...', 'gemboards'),
    onChange,
    value = "",
    size,
    border,
    margin,
    padding,
    style,
    name,
    bg = "#fff",
    onKeyDown,
    autoFocus,
    onBlur,
    fontSize,
    fontWeight,
    lineHeight,
    ...props
}) => {
    const textareaRef = useRef(null);

    useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            textarea.style.height = "auto";
            textarea.style.height = `${Math.min(textarea.scrollHeight, parseInt(maxHeight))}px`;
        }
    }, [value, maxHeight]);

    const handleChange = (e) => {
        if (onChange) {
            onChange(e);
        }
    };

    return (
        <Textarea
            ref={textareaRef}
            value={value}
            name={name}
            onChange={handleChange}
            placeholder={placeholder}
            overflowY="auto"
            resize={resize}
            size={size}
            bg={bg}
            margin={margin}
            padding={padding}
            border={border}
            height={height}
            minRows={minRows}
            maxH={maxHeight}
            style={style}
            onKeyDown={onKeyDown}
            autoFocus={autoFocus}
            onBlur={onBlur}
            fontSize={fontSize}
            fontWeight={fontWeight}
            lineHeight={lineHeight}
            {...props}
            css={{
                '&::-webkit-scrollbar': {
                    width: '8px',
                },
                '&::-webkit-scrollbar-track': {
                    width: '6px',
                },
                '&::-webkit-scrollbar-thumb': {
                    background: "#CBD1D7",
                    borderRadius: '9999px',
                },
            }}
            {...commonInput}
        />
    );
};

export default ResizeAbleTextArea;
