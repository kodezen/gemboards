import React from 'react';
import { __ } from '@wordpress/i18n';
import {
    Button,
    Flex,
    Text,
} from '@chakra-ui/react';

const Header = ({resizeCard, show, setShow,}) => {
    return (
        <Flex direction="column">
            <Text fontSize="16px" fontWeight="500" lineHeight="24px" color="var(--zenboards-font-black)" bg="#fff" p="16px 24px">
                {__('Comments and activity', 'zenboards')}
            </Text>

            <Flex gap="8px" p={resizeCard === "full" ? "0 8px" : "0 12px"} bg="#fff" borderBottom="1px solid var(--zenboards-border-color)">
                <Button
                    onClick={() => setShow("activity")}
                    bg="transparent"
                    color={show === "activity" ? "var(--zenboards-primary-color)" : "var(--zenboards-font-color)"}
                    borderBottom={show === "activity" ? "1px solid var(--zenboards-primary-color)" : "1px solid transparent"}
                >
                    {__("Activity", "zenboards")}
                </Button>
                <Button
                    onClick={() => setShow("comments")}
                    bg="transparent"
                    color={show === "comments" ? "var(--zenboards-primary-color)" : "var(--zenboards-font-color)"}
                    borderBottom={show === "comments" ? "1px solid var(--zenboards-primary-color)" : "1px solid transparent"}
                >
                    {__("Comments", "zenboards")}
                </Button>
            </Flex>
        </Flex>
    );
};

export default Header;
