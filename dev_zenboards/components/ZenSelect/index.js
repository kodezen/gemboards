import { Flex } from '@chakra-ui/react';
import { CiFlag1 } from 'react-icons/ci';
import { components } from 'react-select';

export const CustomOption = (props) => (
    <components.Option {...props}>
        <Flex alignItems="center" gap="8px">
            {props.data.icon}
            <span>{props.data.label}</span>
        </Flex>
    </components.Option>
);

export const CustomSingleValue = (props) => (
    <components.SingleValue {...props}>
        <Flex alignItems="center" gap="8px">
            {props.data.icon}
            <span>{props.data.label}</span>
        </Flex>
    </components.SingleValue>
);

export const PriorityPlaceholder = (props) => (
    <components.Placeholder {...props}>
        <Flex alignItems="center" gap="8px">
            {/* <CiFlag1 /> */}
            <span>{props.children}</span>
        </Flex>
    </components.Placeholder>
);