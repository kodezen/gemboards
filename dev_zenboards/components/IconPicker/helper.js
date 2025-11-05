import { Text } from "@chakra-ui/react";
import * as FaIcons from "react-icons/fa";
import * as MdIcons from "react-icons/md";

const allIcons = { ...FaIcons, ...MdIcons };

export const reactRenderIcon = (iconValue) => {
    const IconComponent = allIcons[iconValue];
    if (IconComponent) {
        return <IconComponent size={14} />;
    }

    return <Text fontWeight="600" fontSize="10px" lineHeight="14px">{iconValue}</Text>;
};
