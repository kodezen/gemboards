import React from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { Text, Button } from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { clearBtn } from '../../../../assets/scss/chakra';
const ZBLabel = ({
    type = "title",
    label = "",
    fontSize = "",
    fontWeight = "",
    margin = "",
    padding = "",
    color = "",
    href = null,
    textAlign= "",
    lineHeight= "",
}) => {
    const variantStyles = {
        heading: {
            fontSize: "24px",
            fontWeight: "600",
            color: "#141A24",
        },
        title: {
            fontSize: "sm",
            fontWeight: "medium",
            color: "#141A24",
        },
        subtitle: {
            fontSize: "sm",
            fontWeight: "normal",
            color: "gray.600",
        },
        miniTitle: {
            fontSize: "xs",
            fontWeight: "normal",
            color: "gray.600",
        },
        basic: {
            fontSize: "14px",
            fontWeight: "500",
            color: "var(--zenboards-font-black)",
        },
        simple: {
            fontSize: "14px",
            fontWeight: "400",
            color: "var(--zenboards-gray-color)",
        },
        bold: {
            fontSize: "16px",
            fontWeight: "600",
            color: "var(--zenboards-font-black)",
        },
    };

    const styles = variantStyles[type] || variantStyles?.title;

    const textProps = {
        fontSize: fontSize || styles?.fontSize,
        fontWeight: fontWeight || styles?.fontWeight,
        color: color || styles?.color,
        margin: margin,
        padding: padding,
        fontFamily: "var(--zenboards-primary-font)",
        textAlign: textAlign,
        lineHeight: lineHeight,
    };

    return (
        <Text {...textProps}>
            {href ? (
                <Button >
                    <Link to={href} color="var(--zenboards-primary-color)">{label}</Link>
                </Button>
            ) : (
                label
            )}
        </Text>
    );
};

export default ZBLabel;
