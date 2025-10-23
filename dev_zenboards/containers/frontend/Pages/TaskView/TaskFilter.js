import React from 'react';
import { __ } from '@wordpress/i18n';
import ZBDrawer from '@ZBComponents/Chakra/ZBDrawer';
import { AvatarFallback, AvatarImage, AvatarRoot, Badge, CheckboxControl, CheckboxHiddenInput, CheckboxLabel, CheckboxRoot, Flex, Input, InputGroup, Text } from '@chakra-ui/react';
import Dropdown from '@ZBComponents/Dropdown';
//icons
import { CiSearch } from "react-icons/ci";
import ZBCustomDrawer from '@ZBComponents/Chakra/ZBDrawer/ZBCustomDrawer';

const checkboxItems = [
    {
        id: 1,
        label: __('No assignee', 'zenboards'),
        avatar: 'https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd',
        name: "John Doe",
    },
    {
        id: 2,
        label: __('Assigned to me', 'zenboards'),
        avatar: 'https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd',
        name: "John Smith",
    },
]

const checkboxItems2 = [
    {
        id: 1,
        label: __('Open', 'zenboards'),
    },
    {
        id: 2,
        label: __('Mark as closed', 'zenboards'),
    },
    {
        id: 3,
        label: __('Closed', 'zenboards'),
    },
    {
        id: 4,
        label: __('Blocked', 'zenboards'),
    },
]

const TaskFilter = ({
    open,
    onClose,
}) => {
    return (
        <ZBCustomDrawer
            open={open}
            close={onClose}
            title={__('Filter', 'zenboards')}
            shrinkPageOnOpen={true}
            closeOnInteractOutside={false}
            backdrop={false}
            resize={false}
            size="sm"
            suffix="task-filter"
        >
            <Flex flexDirection="column" alignItems="center" width="100%" gap="24px" marginTop="24px">
                <Badge colorPalette="yellow" size="lg" width="90%" margin="20px auto">{__('Feature coming soon', 'zenboards')}</Badge>
                {/* <InputGroup flex="1" startElement={<CiSearch />}>
                    <Input placeholder="Search cards, members, and more..." />
                </InputGroup>

                <Flex flexDirection="column" alignItems="flex-start" gap="12px" width="100%">
                    <Text color="gray.700" fontSize="16px" fontWeight="600">{__('Assignee', 'zenboards')}</Text>

                    <Flex flexDirection="column" alignItems="flex-start" gap="8px" width="100%">
                        {checkboxItems.map((item) => (
                            <CheckboxRoot key={item.id}>
                                <CheckboxHiddenInput />
                                <CheckboxControl />
                                <CheckboxLabel display="flex" gap="8px" alignItems="center" fontSize="16px" fontWeight="500">
                                    <AvatarRoot size="xs">
                                        <AvatarFallback name={item.name} />
                                        <AvatarImage src={item.avatar} />
                                    </AvatarRoot>
                                    {item.label}
                                </CheckboxLabel>
                            </CheckboxRoot>
                        ))}
                        <CheckboxRoot width="100%">
                            <CheckboxHiddenInput />
                            <CheckboxControl />
                            <CheckboxLabel width="100%">
                                <Dropdown width='100%' />
                            </CheckboxLabel>
                        </CheckboxRoot>
                    </Flex>
                </Flex>

                <Flex flexDirection="column" alignItems="flex-start" gap="12px" width="100%">
                    <Text color="gray.700" fontSize="16px" fontWeight="600">{__('Stage', 'zenboards')}</Text>
                    <Dropdown width='100%' />
                </Flex>

                <Flex flexDirection="column" alignItems="flex-start" gap="12px" width="100%">
                    <Text color="gray.700" fontSize="16px" fontWeight="600">{__('Task Status', 'zenboards')}</Text>
                    <Flex flexDirection="column" alignItems="flex-start" gap="8px" width="100%">
                        {checkboxItems2.map((item) => (
                            <CheckboxRoot key={item.id}>
                                <CheckboxHiddenInput />
                                <CheckboxControl />
                                <CheckboxLabel fontSize="16px" fontWeight="500">
                                    {item.label}
                                </CheckboxLabel>
                            </CheckboxRoot>
                        ))}
                    </Flex>
                </Flex> */}
            </Flex>
        </ZBCustomDrawer>
    );
};

export default TaskFilter;
