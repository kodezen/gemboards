import React, { useState, useMemo, useEffect } from "react";
import { Box, Grid, Text } from "@chakra-ui/react";
import * as FaIcons from "react-icons/fa";
import * as MdIcons from "react-icons/md";

const allIcons = { ...FaIcons, ...MdIcons };

const IconPicker = ({ onSelect }) => {
    const [search, setSearch] = useState("");
    const [visibleCount, setVisibleCount] = useState(100);

    const filteredIcons = useMemo(() => {
        const icons = Object.keys(allIcons).filter((name) =>
            name.toLowerCase().includes(search.toLowerCase())
        );
        return icons;
    }, [search]);

    useEffect(() => {
        setVisibleCount(100);
    }, [search]);

    const handleScroll = (e) => {
        const bottom =
            e.target.scrollHeight - e.target.scrollTop === e.target.clientHeight;
        if (bottom) {
            setVisibleCount((prev) => Math.min(prev + 100, filteredIcons.length));
        }
    };

    const iconsToShow = filteredIcons.slice(0, visibleCount);

    return (
        <>
            <input
                type="text"
                placeholder="Search icons..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    marginBottom: 16,
                    width: "100%",
                    padding: 6,
                    borderRadius: 4,
                    border: "1px solid var(--zenboards-border-color)",
                }}
            />

            <Box
                maxH="190px"
                overflowY="auto"
                css={{
                    '&::-webkit-scrollbar': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-track': {
                        width: '6px',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        background: "#CBD1D7",
                        borderRadius: '9999px',
                    },
                }}
                onScroll={handleScroll}
                padding="0 8px 0 0"
            >
                <Grid templateColumns="repeat(6, 1fr)" gap={'4px'} marginTop={'4px'}>
                    {iconsToShow.map((iconName) => {
                        const Icon = allIcons[iconName];

                        return (
                            <Box
                                key={iconName}
                                onClick={() => onSelect(iconName)}
                                title={iconName}
                                as="button"
                                border="1px solid"
                                borderColor="gray.300"
                                borderRadius="md"
                                textAlign="center"
                                fontSize="14px"
                                p="4px"
                                _hover={{ bg: 'gray.100' }}
                            >
                                <Icon size={24} />
                            </Box>
                        );
                    })}
                </Grid>

                {visibleCount < filteredIcons.length && (
                    <Text textAlign="center">
                        Loading more...
                    </Text>
                )}
            </Box>
        </>
    );
};

export default IconPicker;
