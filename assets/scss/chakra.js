export const settingsContent = {
    flexDirection: "column",
    w: { base: "100%", sm: "100%", md: "100%", xl: "900px" },
    mx: "auto",
    padding: { base: "12px", sm: "12px", md: "0" },
    mb: "200px"
};

export const settingsInner = {
    bg: "#FFF", p: 6, boxShadow: "var(--gemboards-box-shadow)"
}

export const primaryBtn = {
    size: "sm", bg: "blue.500", _hover: { bg: "blue.400" }
}

export const clearBtn = {
    size: "sm", bg: "transparent", color: "var( --gemboards-blue-2)", _hover: { color: "blue.400" }
}

export const secondaryBtn = {
    size: "sm", bg: "transparent", color: "#454F59"
}

export const responsiveContent = {
    minW: { base: "100%", md: "100%", lg: "680px", xl: "700px" },
    maxW: { base: "100%", md: "100%", lg: "680px", xl: "700px" }
};

export const ZBInput = {
    border: "1px solid #E0E4E8",
    height: "36px",
    width: "100%",
    padding: "0 8px",
    borderRadius: "4px",
    margin: "0",
    background: "transparent !important",
    color: "#141A24 !important",
    _hover: {
        border: "1px solid #E0E4E8 !important",
        boxShadow: "none !important",
        outline: "none !important"
    },
    _focus: {
        border: "1px solid #E0E4E8 !important",
        boxShadow: "none !important",
        outline: "none !important"
    },
};

export const ZBTextarea = {
    border: "1px solid #E0E4E8",
    height: "100px",
    width: "100%",
    padding: "12px",
    borderRadius: "4px",
    margin: "0",
    background: "transparent !important",
    color: "#141A24 !important",
    _hover: {
        border: "1px solid #E0E4E8 !important",
        boxShadow: "none !important",
        outline: "none !important"
    },
    _focus: {
        border: "1px solid #E0E4E8 !important",
        boxShadow: "none !important",
        outline: "none !important"
    },
}

export const commonBtn = {
    minW: "auto",
    w: "auto",
    height: "auto",
    padding: "0",
}

export const saveSm = {
    bg: "var(--gemboards-primary-color)",
    color: "#FFF",
    lineHeight: "16px",
    fontSize: "12px",
    fontWeight: "500",
    variant: "plain",
    size: "xs",
    borderRadius: "4px",
    width: "auto",
    height: "auto",
    minWidth: "auto",
    padding: "4px",
    justifyContent: "flex-start",
}

export const cancelSm = {
    bg: "var(--gemboards-border-color)",
    color: "var(--gemboards-font-black)",
    lineHeight: "16px",
    fontSize: "12px",
    fontWeight: "500",
    variant: "plain",
    size: "xs",
    borderRadius: "4px",
    width: "auto",
    height: "auto",
    minWidth: "auto",
    padding: "4px",
    justifyContent: "flex-start",
    boxShadow: "0 0 0 1px #CBD1D7 inset;",
}

export const createBtn = {
    bg: "var(--gemboards-primary-color)",
    lineHeight: "20px",
    fontSize: "14px",
    fontWeight: "400",
    width: "auto",
    height: "auto",
    minWidth: "auto",
    padding: "8px 14px",
}

export const cancelBtn = {
    bg: "transparent",
    color: "var(--gemboards-font-black)",
    border: "1px solid var(--gemboards-border-color)",
    lineHeight: "20px",
    fontSize: "14px",
    fontWeight: "400",
    width: "auto",
    height: "auto",
    minWidth: "auto",
    padding: "8px 14px",
}

export const commonInput = {
    color: "var(--gemboards-font-black) !important" ,
    borderColor: "var(--gemboards-border-color)" ,
    outline: "var(--gemboards-primary-color)" ,
    _active: "var(--gemboards-primary-color)" ,
    _focus: { borderColor: "var(--gemboards-primary-color)"}
}

export const xCloseBtn = {
    size: "xs" ,
    color: "var(--gemboards-font-color)" ,
    bg: "transparent" ,
    border: "1px solid var(--gemboards-border-color)" ,
    _hover: {bg: "var(--gemboards-secondary-color)"},
}

export const fontBold = {
    color: "var(--gemboards-font-black)",
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: "500",
}

export const smPlainBtn = {
    _hover: {bg: "var(--gemboards-secondary-color)" },
    size: "sm",
    fontSize: "14px",
    lineHeight: "20px",
    fontWeight: "500",
    variant: "plain",
    display: "flex",
    justifyContent: "flex-start",
    gap: "8px",
    color: "var(--gemboards-font-black)",
}
