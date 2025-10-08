import { Flex, Text } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import React from 'react';

const sprints =[
  {name:__('Total' , 'zenboards') ,pts: 10 , days: __('In 7 days' , 'zenboards')},
  {name:__('Started' , 'zenboards') ,pts: 10 , days: __('In 7 days' , 'zenboards')},
  {name:__('Completed' , 'zenboards') ,pts: 10 , days: __('In 7 days' , 'zenboards')},
]

const SprintTasks = () => {
  return (
    <Flex gap={3} padding={4}>
      {
        sprints.map(item=>{
          return(
            <Flex 
               padding='4px 16px' 
               border='1px solid var(--zenboards-border-color)' 
               flexDirection='column' 
               flex={1} borderRadius='4px'
               >
                 <Text fontSize='0.875rem' color='var(--zenboards-gray-color)'>
                   {item.name}
                 </Text>
                 <Text fontSize='1.25rem' fontWeight='600'>
                   {item.pts} {__('pts' ,'zenboards')}
                   </Text>
                 <Text fontSize='0.75rem' color='var(--zenboards-gray-color)'>
                   {item.days}
                 </Text>
            </Flex>
          )
        })
      }
      
    </Flex>
  );
};

export default SprintTasks;