import React from 'react';
import { Avatar, AvatarGroup, Badge, Box, Button, Table, Text} from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import { GrFlag } from "react-icons/gr";

const items = [
  { 
    id: 1, 
    name: __("Payment not showing in dash" , 'zenboards'), 
    assignees: <AvatarGroup gap="0" spaceX="-3" size="xs">
      <Avatar.Root>
        <Avatar.Fallback name="Uchiha Sasuke" />
        <Avatar.Image src="https://cdn.myanimelist.net/r/84x124/images/characters/9/131317.webp?s=d4b03c7291407bde303bc0758047f6bd" />
      </Avatar.Root>

      <Avatar.Root>
        <Avatar.Fallback name="Baki Ani" />
        <Avatar.Image src="https://cdn.myanimelist.net/r/84x124/images/characters/7/284129.webp?s=a8998bf668767de58b33740886ca571c" />
      </Avatar.Root>
      <Avatar.Root variant="solid">
        <Avatar.Fallback>+3</Avatar.Fallback>
      </Avatar.Root>
    </AvatarGroup>, 
    end_Date: 'Nov 5, 2025' ,
    status:'to-do',
    priority:'high', 
    bug: false
  },

  { id: 2, 
    name: "Academy LMS home page  UI design", 
    assignees: <Avatar.Root shape="full" size="xs">
        <Avatar.Fallback name="Random User" />
        <Avatar.Image src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04" />
      </Avatar.Root>,
    end_Date: 'Nov 5, 2025' ,
    status:'done',
    priority:__('high' , 'zenboards'),
    bug: true
  },
    { id: 2, 
    name: "Academy LMS home page  UI design", 
    assignees: <Avatar.Root shape="full" size="xs">
        <Avatar.Fallback name="Random User" />
        <Avatar.Image src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04" />
      </Avatar.Root>,
    end_Date: 'Nov 5, 2025' ,
    status:'done',
    priority:'high',
    bug: true
  },
    { id: 2, 
    name: "Academy LMS home page  UI design", 
    assignees: <Avatar.Root shape="full" size="xs">
        <Avatar.Fallback name="Random User" />
        <Avatar.Image src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04" />
      </Avatar.Root>,
    end_Date: 'Nov 5, 2025' ,
    status:'done',
    priority:'high',
    bug: false
  },
  
]
const TaskThisWeek = () => {

  return (
     <Table.Root variant="unstyled" borderRadius='4px' border='1px solid var(--zenboards-border-color)'

     >
     <Table.Header>
       <Table.Row border='1px solid var(--zenboards-border-color)'>
       <Table.Cell colSpan={3} border='none' fontSize="1rem" fontWeight="500" color="var(--zenboards-font-black)">
         {__('Tasks this week', 'zenboards')}
       </Table.Cell>
     <Table.Cell colSpan={2} border='none' textAlign='right'>
      <Button color='var(--zenboards-primary-color)' variant='plain' padding={0}>
        {__('View All', 'zenboards')}
      </Button>
    </Table.Cell>
  </Table.Row>

  <Table.Row border='1px solid var(--zenboards-border-color)'>
    <Table.Cell fontSize="0.875rem" color="var(--zenboards-gray-color)" border="none">
      {__('Name', 'zenboards')}
    </Table.Cell>

    <Table.Cell fontSize="0.875rem" color="var(--zenboards-gray-color)" border="none">
      {__('Assignees', 'zenboards')}
    </Table.Cell>

    <Table.Cell fontSize="0.875rem" color="var(--zenboards-gray-color)" border="none">
      {__('End Date', 'zenboards')}
    </Table.Cell>

    <Table.Cell fontSize="0.875rem" color="var(--zenboards-gray-color)" border="none">
      {__('Status', 'zenboards')}
    </Table.Cell>

    <Table.Cell 
          fontSize="0.875rem" 
          color="var(--zenboards-gray-color)" 
          border="none"
          width='15%'
          textAlign='left'
          >
          {__('Priority', 'zenboards')}
    </Table.Cell>
  </Table.Row>
</Table.Header>

  <Table.Body borderInline='1px solid var(--zenboards-border-color)'>
    {items.map((item) => (
      <Table.Row key={item.id} borderBottom='1px solid var(--zenboards-border-color)' _even={{ bg: "transparent" }}
       _hover={{ bg: "transparent" }}>
        <Table.Cell  
          color='var(--zenboards-font-black)' 
          fontSize="0.875rem" 
          border='none'
          display='flex'
          gap='16px'
          >{item.name}
           {
                item.bug === true ?
                <Badge 
                colorPalette="red"
                          borderRadius='4px' 
                          border='1px solid var(--zenboards-border-color)' 
                          fontSize='0.75rem' 
                          size='md'
                          >
                            {__('Bugs' , 'zenboards')}
                          </Badge>
                         :
                         ''
                      }
        </Table.Cell>
        <Table.Cell  color='var(--zenboards-font-black)' fontSize="0.875rem" border='none'>{item.assignees}</Table.Cell>
        <Table.Cell fontWeight='500'  color='var(--zenboards-font-black)' fontSize="0.875rem" border='none'>{item.end_Date}
        </Table.Cell>
        <Table.Cell 
              fontSize='0.75rem'
              border='none'
              fontWeight='500'
              >
                <Badge colorPalette={item.status === 'to-do' ? 'gray' : 'green'} size='md' fontSize='0.75rem'>
                      {
                        item.status === 'to-do' 
                        ? 
                        <span>{__('To Do' , 'zenboards')}</span> 
                        : 
                        <span>{__('Done' , 'zenboards')}</span>
                        }
                </Badge>
                 
        </Table.Cell>
        <Table.Cell 
              border='none'
              width='15%'
              textAlign='center'
              >
              {
                item.priority === 'high' ? 
                <Box
                color='#E2483D' 
                display='flex' 
                fontSize='0.75rem' 
                fontWeight='500'
                alignItems='center'
                justifyContent='flex-start'
                gap='5px'
                >
                <GrFlag size={15}/> {__('High' , 'zenboards')}
                </Box>
                :
               <Text>{__('Low' , 'zenboards')}</Text> 
              }
        </Table.Cell>
      </Table.Row>
    ))}
  </Table.Body>
     </Table.Root>

  );
};

export default TaskThisWeek;