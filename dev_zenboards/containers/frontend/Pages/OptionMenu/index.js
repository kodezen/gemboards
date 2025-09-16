import { Menu, Portal, Box, Flex ,Text,Button } from '@chakra-ui/react';
import React from 'react';
import { PiDotsThreeBold } from 'react-icons/pi';
import { LuCopy, LuPencil } from 'react-icons/lu';
import { GoLink, GoPlus } from 'react-icons/go';
import { TbDroplet } from 'react-icons/tb';
import { FaLeaf, FaRegStar } from 'react-icons/fa6';
import { HiOutlineArchive } from 'react-icons/hi';
import { FaRegTrashAlt } from 'react-icons/fa';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { __ } from '@wordpress/i18n';
import IconColor from '../Board/IconColor';
import { useState } from 'react';
import { TbAlignBoxTopCenter } from 'react-icons/tb';

const colors = [
		'#22A06B',
		'#6B38EC',
		'#388BFF',
		'#E2483D',
		'#CD519D',
		'#000',
		'#EA580C',
		'#E2B203',
		'#0891B2',
		'#E0E4E8',
	];

const OptionMenu = () => {
  const [iconColor, setIconColor] = useState('#388BFF');
  const [isClose, setIsClose]=useState(true)
  const [closeMenu, setCloseMenu]=useState(false)
  const options = [
    {label: 'Rename', value: 'rename', color: '#586774', icon: <LuPencil />, borer: 'none'},
    {label: 'Copy Link', value: 'copy', color: '#586774', icon: <GoLink />, borer: '1px solid rgba(20, 26, 36, 0.10)'} ,
    {
  label: 'Color',
  value: 'color',
  color: '#586774',
  icon: <TbDroplet />,
  borer: 'none',
  rightIcon: (
    <IconColor
      colors={colors}
      textTitle="Colors"
      defaultTextColor={iconColor}
      onSelectColor={setIconColor}
      setCloseMenu={setCloseMenu}  

    >
      <MdOutlineKeyboardArrowRight size={15} color="#586774" />
    </IconColor>
  ),
},
    {label: 'Favorite', value: 'favorite', color: '#586774', icon: <FaRegStar />, borer: 'none', rightIcon: ''},
    {label: 'Duplicate', value: 'duplicate', color: '#586774', icon: <LuCopy />, borer: '1px solid rgba(20, 26, 36, 0.10)'},
    {label: 'Archive', value: 'archive', color: '#586774', icon: <HiOutlineArchive />, borer: 'none'},
    {label: 'Delete', value: 'delete', color: '#E2483D', icon: <FaRegTrashAlt />, borer: 'none'},
  ];

  const handleItemClick =(value)=>{ 
    if(value==='color'){ setIsClose(false) 
    }else{ setIsClose(true) 
  }}

  return (
    <Menu.Root positioning={{
				placement: 'right-start'
			}}
        closeOnSelect={isClose}
        open={closeMenu}        
        onOpenChange={setCloseMenu} 
      >
      <Menu.Trigger asChild>
        <Flex alignItems={'center'} justifyContent={'space-between'} marginLeft={'15px'} marginRight={'5px'}>
          <Flex alignItems={'center'}  gap='5px'>
           <TbAlignBoxTopCenter color={iconColor}/>
            <Text fontSize={'14px'} fontWeight={'500'}>Plugin Development</Text>
          </Flex>
          <PiDotsThreeBold  onClick={()=>setCloseMenu(true)}/>
        </Flex>
      </Menu.Trigger>

      <Portal>
        <Menu.Positioner>
          <Menu.Content
            minW="212px"       
            maxH="none"         
            overflow="visible"
            py="10px"
            p={0}
          >
            {options.map((option) => {
              return (
              <Menu.Item
                key={option.value}
                value={option.value}
                color={option.color}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                borderBottom={option.borer}
                paddingBlock="8px"
                onClick={()=>handleItemClick(option.value)}
              >
                <Flex alignItems="center" gap="6px">
                  {option.icon}
                  <span>{__(option.label , 'zenboards')}</span>
                </Flex>
                {option.rightIcon && 
                <Box variant='plain'>{option.rightIcon}</Box>
                }
              </Menu.Item>
            )
            })}
          </Menu.Content>
        </Menu.Positioner>
      </Portal>
    </Menu.Root>
  );
};

export default OptionMenu;
