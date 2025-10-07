import React from 'react';
import { Box, Button, Table, Text} from '@chakra-ui/react';
import { CiFlag1 } from "react-icons/ci";
import { __ } from '@wordpress/i18n';

const items = [
  { 
    id: 1, 
    name: __("Payment not showing in dash" , 'zenboards'), 
    end_Date: 'Nov 5, 2025' ,
    status:'to-do',
    priority:__('low' , 'zenboards')
  },

  { id: 1, 
    name: "Academy LMS home page  UI design",
    end_Date: 'Nov 5, 2025' ,
    status:'done',
    priority:__('high' , 'zenboards')
  },
  
]
const AssignedToMe = () => {
  return (
     <Table.Root unstyled={true} border='1px solid var(--zenboards-border-color)'>
     <Table.Header>
       <Table.Row border='1px solid var(--zenboards-border-color)'>
       <Table.Cell colSpan={3} border='none' fontSize="1rem" fontWeight="500" color="var(--zenboards-font-black)">
      {__('Assigned to me', 'zenboards')}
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
      {__('End Date', 'zenboards')}
    </Table.Cell>

    <Table.Cell fontSize="0.875rem" color="var(--zenboards-gray-color)" border="none">
      {__('Status', 'zenboards')}
    </Table.Cell>

    <Table.Cell 
          fontSize="0.875rem" 
          color="var(--zenboards-gray-color)" 
          border="none"
          width='116px'
          >
          {__('Priority', 'zenboards')}
    </Table.Cell>
  </Table.Row>
</Table.Header>

  <Table.Body borderInline='1px solid var(--zenboards-border-color)'>
    {items.map((item) => (
      <Table.Row key={item.id} borderBottom='1px solid var(--zenboards-border-color)'>
        <Table.Cell  color='var(--zenboards-font-black)' fontSize="0.875rem" border='none'>{item.name}</Table.Cell>
        <Table.Cell  color='var(--zenboards-font-black)' fontSize="0.875rem" border='none'>${item.end_Date}
        </Table.Cell>
        <Table.Cell 
              fontSize='0.75rem'
              border='none'
              fontWeight='500'
              >
                <Box width='60px' display='flex' alignItems='center' justifyContent='center' padding='3px' borderRadius='4px' background={item.status === 'to-do' ? 'var(--zenboards-border-color)' : '#BAF3DB'}
                color={item.status === 'to-do' ? 'var(--zenboards-font-black)' :'#1F845A'}>
                      {
                         item.status === 'to-do' ? <span>{__('To Do' , 'zenboards')}</span> : <span>{__('Done' , 'zenboards')}</span>
                      }
                      </Box>
                 
        </Table.Cell>
        <Table.Cell 
              border='none'
              width='116px'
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
                <CiFlag1 size={16}/> {__('High' , 'zenboards')}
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

export default AssignedToMe;