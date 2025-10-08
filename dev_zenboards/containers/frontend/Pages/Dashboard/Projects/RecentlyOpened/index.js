import { Box ,Flex ,Text} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import React from 'react';
import { LuSquareKanban } from "react-icons/lu";
import { FaRegFolder } from "react-icons/fa6";
import { LuFileX2 } from "react-icons/lu";

const data=[
  {list:'In Dev Team' , board: 'ZenBoards UI Design' , folder:'In Marketing Team', scrum: 'In Dev team'}
]

const RecentlyOpened = () => {
  return (
    <Flex 
    border='1px solid var(--zenboards-border-color)' 
    flexDirection='column' 
    borderRadius='6px'
    height='100%'
    >
      <Text 
        borderBottom="1px solid var(--zenboards-border-color)"  
        fontWeight='500' 
        padding={4}
        >
         {__('Recently open' , 'zenboards')}
      </Text>
        {
         data.length > 0 ?
          <Box height='100%'>
        {
          data.map(item=>{
            return(
          <Flex padding='12px 0px 40px 16px' flexDir='column' gap={3}> 
            <Flex alignItems='center' gap={2}> 
               <LuSquareKanban/>
               <Text fontSize='0.875rem'>{__('List' , 'zenboards')}</Text> 
               <Box color='var(--zenboards-gray-color)'>•</Box>
               <Text fontSize='0.75rem' color='var(--zenboards-gray-color)'>{item.list}</Text> 
            </Flex>
           
            <Flex alignItems='center' gap={2}> 
               <LuSquareKanban/>
               <Text fontSize='0.875rem'>{__('ZenBoards UI Design' , 'zenboards')}</Text> 
               <Box color='var(--zenboards-gray-color)'>•</Box>
               <Text fontSize='0.75rem' color='var(--zenboards-gray-color)'>{item.board}</Text> 
            </Flex>

            <Flex alignItems='center' gap={2}> 
               <FaRegFolder size={16}/>
               <Text fontSize='0.875rem'>{__('Folder 1' , 'zenboards')}</Text> 
               <Box color='var(--zenboards-gray-color)'>•</Box>
               <Text fontSize='0.75rem' color='var(--zenboards-gray-color)'>{item.board}</Text> 
            </Flex>

            <Flex alignItems='center' gap={2}> 
              <Box>
                  <svg xmlns="http://www.w3.org/2000/svg" width="17" height="18" viewBox="0 0 17 18" fill="none">
                  <g clip-path="url(#clip0_1941_15091)">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M8.50002 2.22927C7.18775 2.22927 5.92923 2.75056 5.00131 3.67848C4.0734 4.60639 3.5521 5.86491 3.5521 7.17718C3.5521 8.48945 4.0734 9.74797 5.00131 10.6759C5.92923 11.6038 7.18775 12.1251 8.50002 12.1251H14.1667L11.8542 9.8126L12.9584 8.70843L16.6042 12.3543C16.7505 12.5008 16.8327 12.6993 16.8327 12.9063C16.8327 13.1134 16.7505 13.3119 16.6042 13.4584L12.9584 17.1043L11.8542 16.0001L14.1667 13.6876H0.166687V12.1251H4.26877C3.43876 11.4153 2.80065 10.5081 2.41316 9.48708C2.02568 8.46602 1.90128 7.36389 2.05142 6.28215C2.20155 5.20041 2.6214 4.17382 3.27231 3.29688C3.92322 2.41994 4.78428 1.72084 5.77621 1.26393C6.76815 0.807013 7.85909 0.606973 8.9486 0.682222C10.0381 0.757471 11.0912 1.10559 12.0109 1.69453C12.9306 2.28348 13.6874 3.09432 14.2115 4.05241C14.7357 5.01051 15.0104 6.08507 15.0104 7.17718H13.4479C13.4479 5.86491 12.9266 4.60639 11.9987 3.67848C11.0708 2.75056 9.81229 2.22927 8.50002 2.22927Z" fill="#141A24"/>
                  </g>
                  <defs>
                  <clipPath id="clip0_1941_15091">
                  <rect width="16.6667" height="16.6667" fill="white" transform="translate(0.166687 0.666748)"/>
                  </clipPath>
                  </defs>
                  </svg>
              </Box> 
              <Text fontSize='0.875rem'>{__('Plugin Development' , 'zenboards')}</Text> 
              <Box color='var(--zenboards-gray-color)'>•</Box>
              <Text fontSize='0.75rem' color='var(--zenboards-gray-color)'>{item.board}</Text> 
            </Flex>
          </Flex>
            )
          })
        }
          </Box>
        :
        <Box height='100%'>
           <Flex 
             flexDirection='column' 
             justifyContent='center' 
             alignItems='center' 
             padding='24px 16px' 
             gap={4} height='100%'
             >
              <LuFileX2 size={30}/>
              <Text fontWeight='600'>
                {__('No recently opened any files' , 'zenboards')}
              </Text>
              <Text 
                textAlign='center' 
                paddingInline={4} 
                fontSize='0.875rem' 
                color='var(--zenboards-gray-color)'
                >
                {__('You haven’t opened any files yet. Start by opening one to see it here.' , 'zenboards')}
             </Text>
          </Flex>
        </Box>  
    }
    </Flex>
  );
};

export default RecentlyOpened;