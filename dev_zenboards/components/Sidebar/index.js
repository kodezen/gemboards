import {
  Box,
  Flex,
  Text,
  IconButton,
} from "@chakra-ui/react"
import { __ } from '@wordpress/i18n';
import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { openBoardDrawer } from "@ZRedux/slices/BoardSlice/BoardSlice";
//icons
import { RxDashboard } from "react-icons/rx";
import { IoSettingsOutline } from "react-icons/io5";
import { LuStretchHorizontal } from "react-icons/lu";
import { FiPieChart } from "react-icons/fi";
import { GoPlus } from "react-icons/go";
import { DiScrum } from "react-icons/di";
import CreateProject from "@ZContainers/frontend/Pages/Projects";
import CreateBoard from "@ZContainers/frontend/Pages/Board";
import OptionMenu from "@ZContainers/frontend/Pages/OptionMenu";

const mainItems = [
  { title: "Dashboard", icon: RxDashboard, url: "/", },
  { title: "Boards", icon: LuStretchHorizontal, url: "/boards", },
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

  // const boardItems = [
  //   {
  //     title: "Kanban board",
  //     icon: LuStretchHorizontal,
  //     hasSubmenu: true,
  //     subItems: boards.data.filter(item => item.board_type === 'kanaban').map((item) => ({ title: item.board_title, id: item.board_id })),
  //   },
  //   {
  //     title: "Scrum board",
  //     icon: DiScrum,
  //     hasSubmenu: true,
  //     subItems: boards.data.filter(item => item.board_type === 'scrum').map((item) => ({ title: item.board_title, id: item.board_id })),
  //   },
  // ]
  const activeRoutePath = `/${location.pathname.split('/')[1]}`;
  const activeRoutePathForBoards = `/${location.pathname.split('/')[2]}`;
  const dispatch = useDispatch();

  return (
    <Box w={toggleOpen ? '64' : '14'} divideY={1} borderRight="1px" borderColor="gray.200" h="100vh" bg="white">
      {toggleOpen ? (
        <>
          <Box py={3}>
            <Text fontSize="12px" my={'6px'} fontWeight="medium" color="gray.500" ml='25px' letterSpacing="wider">
              {__(' MAIN' ,'zenboards')}
             
            </Text>
            <Box as="ul" align="stretch" spacing={1} px={3} mb={4}>
              {mainItems.map((item) => {
                if (activeRoutePath === item.url) item.isActive = true;
                else item.isActive = false;

                return (
                  <Flex
                    textDecoration="none"
                    onClick={() => navigate(item.url)}
                    justify="space-between"
                    align="center"
                    px={3}
                    py={2}
                    cursor="pointer"
                    _hover={{ bg: "gray.50" }}
                    borderRadius="lg"
                    as="li"
                    key={item.title}
                    justifyContent="flex-start"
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
                    <Text fontSize={item.isActive ? "md" : "sm"} color={item.isActive ? "blue.600" : "gray.600"}>
                      {__(item.title, "zenboards")}
                    </Text>

                  </Flex>
                )
              })}
            </Box>
          </Box>
          <Box >
            {/* <Flex justify="space-between" align="center" mt={4}>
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
            </Flex> */}
            <CreateProject/>
            {/* <CreateBoard/>
            <OptionMenu/> */}
            
         
            
            <Box as="ul" align="stretch" spacing={1} px={3}>
              {/* {boardItems.map((item) => (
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
              ))} */}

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
          </Box>
        </>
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
    </Box>
  )
}

export default ZbSidebar
