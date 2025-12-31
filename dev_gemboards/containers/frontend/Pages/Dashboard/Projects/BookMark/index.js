import React from 'react';
import { __ } from '@wordpress/i18n';
import { Badge, Box, CloseButton, Flex, IconButton, Text } from '@chakra-ui/react';
import { LuSquareKanban } from "react-icons/lu";
import { ImAttachment } from "react-icons/im";
import { LuFileX2 } from "react-icons/lu";
import MarketingTag from '@GemBoardsComponents/MarketingTag';
import BoxView from '@GemBoardsComponents/BoxView/BoxView';
import ComingSoon from '@GemBoardsComponents/ComingSoon';

const data = [
  { list: 'In Dev Team' }
]

const BookMark = () => {
  return (
    <BoxView title={__("Bookmark", "gemboards")}>
      <Flex
        flexDirection='column'
        justifyContent='center'
        alignItems='center'
        padding='24px 16px'
        height='100%'
      >
        <ComingSoon />
      </Flex>

      {/* {
    //     data.length > 0
    //       ?
    //       <Box height='100%' >
    //         {
    //           data.map(item => {
    //             return (
    //               <Flex padding='5px 12px' background='#F6F7F8'>
    //                 <Flex alignItems='center' gap={2} width='90%'>
    //                   <LuSquareKanban />
    //                   <Text fontSize='0.875rem'>{__('List', 'gemboards')}</Text>
    //                   <Box color='var(--gemboards-gray-color)'>•</Box>
    //                   <Text fontSize='0.75rem' color='var(--gemboards-gray-color)'>{item.list}</Text>
    //                 </Flex>
    //                 <Flex gap='8px'>
    //                   <IconButton variant='outline' size='xs' background='#FFF'>
    //                     <ImAttachment />
    //                   </IconButton>
    //                   <CloseButton variant='outline' size='xs' background='#FFF' />
    //                 </Flex>
    //               </Flex>
    //             )
    //           })
    //         }
    //       </Box>
    //       :
    //       (
    //         <Box height='100%'>
    //           <Flex
    //             flexDirection='column'
    //             justifyContent='center'
    //             alignItems='center'
    //             padding='24px 16px'
    //             gap={4} height='100%'
    //           >
    //             <LuFileX2 size={30} />
    //             <Text fontWeight='600'>
    //               {__('Your bookmark list is empty', 'gemboards')}
    //             </Text>
    //             <Text
    //               textAlign='center'
    //               paddingInline={4}
    //               fontSize='0.875rem'
    //               color='var(--gemboards-gray-color)'
    //             >
    //               {__('You haven’t saved anything yet. Bookmark your favorites to find them quickly.', 'gemboards')}
    //             </Text>
    //           </Flex>
    //         </Box>
    //       )
    //   } */}
    </BoxView>
  );
};

export default BookMark;
