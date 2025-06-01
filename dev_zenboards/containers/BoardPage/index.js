import React, { useState } from 'react';
import { __ } from '@wordpress/i18n';
import { Container, For, Stack } from '@chakra-ui/react';
import BoardColumns from '@ZComponents/BoardColumns';
import './styles.scss';

const BoardPage = () => {
    const [isLoading, setIsLoading] = useState(false);


    return (
        // <Stack>
        //     <For each={["sm", "md", "xl", "2xl"]}>
        //         {(size) => (
                    <Container
                     px="2" 
                     padding="12px"
                     display="flex"
                     gap="12px"
                     alignItems="flex-start"
                     >
                        <BoardColumns title={__("To Do", "zenboards")}/>
                        <BoardColumns title={__("In Progress", "zenboards")}/>
                        <BoardColumns title={__("Done", "zenboards")}/>
                    </Container>
        //         )}
        //     </For>
        // </Stack>
    );
};

export default BoardPage;