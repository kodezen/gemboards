import {
  Box,
  Flex,
  Text,
  Button,
} from "@chakra-ui/react"
import { __ } from '@wordpress/i18n';
import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"

//icons
import { RxDashboard } from "react-icons/rx";
import { IoSettingsOutline } from "react-icons/io5";
import CreateProject from "@ZContainers/frontend/Pages/Projects";
import { IoIosArrowForward } from "react-icons/io";

const mainItems = [
  { title: "Dashboard", icon: RxDashboard, url: "/", },
  // { title: "Report", icon: FiPieChart, url: "/reports" },
  // { title: "Settings", icon: IoSettingsOutline, url: "/settings" },
  { title: "Settings", icon: IoSettingsOutline, url: "/settings" },
]

const ZbSidebar = ({ toggleOpen }) => {
  const boards = useSelector((state) => state.boards);
  const [expandedBoards, setExpandedBoards] = useState(["Kanban board"]);
  const [activeBoardId, setActiveBoardId] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  const toggleBoard = (boardTitle) => {
    setExpandedBoards((prev) =>
      prev.includes(boardTitle)
        ? prev.filter((title) => title !== boardTitle)
        : [...prev, boardTitle]
    )
  }

  const activeRoutePath = `/${location.pathname.split('/')[1]}`;
  const activeRoutePathForBoards = `/${location.pathname.split('/')[2]}`;
  const dispatch = useDispatch();

  return (
    <>
      {toggleOpen ? (
        <Flex direction="column" padding="20px 16px 0 16px" width={toggleOpen ? "264px" : "0"} borderRight="1px solid var(--zenboards-border-color)">
          <Text fontSize="12px" fontWeight="500" lineHeight="16px" p={1} mb={1}>
            {__(' MAIN', 'zenboards')}
          </Text>

          {mainItems.map((item, index, array) => {
            if (activeRoutePath === item.url) item.isActive = true;
            else item.isActive = false;

            return (
              <Button
                onClick={() => navigate(item.url)}
                _hover={{ bg: "gray.50" }}
                key={item?.index}
                size="sm"
                fontWeight="500"
                variant="plain"
                display="flex"
                justifyContent="space-between"
                gap={3}
                width="100%"
                padding="8px"
                height="auto"
                marginBottom={index === array.length - 1 ? "0px" : "4px"}
              >
                <Flex gap={1}>
                  {item.icon && <item.icon />}
                  <Text fontSize="14px" fontWeight="500" lineHeight="20px" color="var(--zenboards-font-color)">
                    {__(item?.title, "zenboards")}
                  </Text>
                </Flex>
                {item?.isActive && <IoIosArrowForward />}
              </Button>
            )
          })}

          <CreateProject />
        </Flex>
      ) : (
        <>
          <Box py="12px">
            <Text fontSize="12px" my={'6px'} fontWeight="medium" color="gray.600" textAlign="center">
              {__("MAIN", "zenboards")}
            </Text>
            <Box as="ul" align="stretch" spacing="4px" px="8px" mb="16px">
              {mainItems.map((item) => {
                if (activeRoutePath === item.url) item.isActive = true;
                else item.isActive = false;
                return (
                  <Flex
                    key={item.title}
                    // textDecoration="none"
                    onClick={() => navigate(item.url)}
                    // justify="space-between"
                    align="center"
                    px="8px"
                    py="5px"
                    cursor="pointer"
                    _hover={{ bg: "gray.100" }}
                    borderRadius="lg"
                    as="li"
                    // justifyContent="flex-start"
                    size="sm"
                    fontWeight={item.isActive ? "medium" : "normal"}
                    variant="ghost"
                    bg={item.isActive ? "#E9F2FF" : "transparent"}
                    color={item.isActive ? "blue.600" : "gray.600"}
                    hover={{ bg: "blue.50", color: "blue.600" }}
                    gap={3}
                    mb={1}
                  >
                    {item.icon && <item.icon />}
                  </Flex>
                )
              })}
            </Box>
          </Box>
        </>
      )}
    </>
  )
}

export default ZbSidebar;

{/* <CreateBoard/>
<OptionMenu/> */}

{/* <Box >
  <Flex justify="space-between" align="center" mt={4}>
    <Text fontSize="xs" fontWeight="medium" color="gray.500" ml='25px' letterSpacing="wider">
        {__('BOARD' ,'zenboards')}
    </Text>
    <IconButton
      aria-label="Add board"
      variant="ghost"
      size="sm"   
      color="gray.700"
    >
      <GoPlus
      onClick={() => {
        dispatch(openBoardDrawer(true));
      }}/>   
    </IconButton>
  </Flex>
  

  
  <Box as="ul" align="stretch" spacing={1} px={3}>
    {boardItems.map((item) => (
      <>
        <Flex
          as="li"
          onClick={() => item.hasSubmenu && toggleBoard(item.title)}
          justify="space-between"
          align="center"
          px={3}
          py={2}
          cursor="pointer"
          _hover={{ bg: "gray.50" }}
          borderRadius="lg"
        >
          <Flex align="center" gap={3}>
            {item.icon && <item.icon />}
            <Text fontSize="sm" color="gray.600">
              {__(item.title, "zenboards")}
            </Text>
          </Flex>
          {item.hasSubmenu &&
            (expandedBoards.includes(item.title) ? <ChevronDownIcon /> : <ChevronDownIcon />)}
        </Flex>
        {item.hasSubmenu && expandedBoards.includes(item.title) && item.subItems?.map((subItem, subIndex) => (
          <Box
            as={"li"}
            key={subIndex}
            onClick={(e) => {
              e.stopPropagation();
              setActiveBoardId(subItem.id);
              navigate(`/boards/${subItem.id}`);
            }}
            ml={6}
            mt="5px"
            px={3}
            py={2}
            fontSize="sm"
            fontWeight={activeBoardId === subItem.id ? 500 : 400}
            bg={activeBoardId === subItem.id ? "blue.50" : "transparent"}
            color={activeBoardId === subItem.id ? "blue.600" : "gray.600"}
            borderRadius="lg"
            _hover={{ bg: "gray.50" }}
          >
            {__(subItem.title, "zenboards")}
          </Box>
        ))}
      </>
    ))}

    {boards.data.map((item,) => (
      <Box
        as={"li"}
        key={item.board_id}
        onClick={(e) => {
          e.stopPropagation();
          setActiveBoardId(item.board_id);
          navigate(`/boards/${item.board_id}`);
        }}
        mt="5px"
        px={3}
        py={2}
        fontSize="sm"
        cursor="pointer"
        fontWeight={activeRoutePathForBoards.includes(String(item.board_id)) ? 500 : 400}
        bg={activeRoutePathForBoards.includes(String(item.board_id)) ? "blue.50" : "transparent"}
        color={activeRoutePathForBoards.includes(String(item.board_id)) ? "blue.600" : "gray.600"}
        borderRadius="lg"
        _hover={{ bg: "gray.50" }}
      >
        {__(item.board_title, "zenboards")}
      </Box>
    ))}

  </Box>
</Box> */}