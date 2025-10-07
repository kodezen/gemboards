import { Box, Text ,Flex } from '@chakra-ui/react';
import React from 'react';
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';

const SprintChart = () => {
  const lineData = [
    { Total: 10, Started: 5, Completed: 3 },
    { Total: 20, Started: 10, Completed: 7 },
    { Total: 30, Started: 15, Completed: 10 },
    { Total: 40, Started: 20, Completed: 10 },
  ];

  const renderLegend = (props) => {
    const { payload } = props;
    const order = ["Total", "Started", "Completed"];
    const orderedPayload = order.map(name =>
      payload.find(entry => entry.value === name)
    );

    return (
      <Box display="flex" justifyContent="flex-start" gap={3} p={2}>
        {orderedPayload.map((entry, index) => {
          if (!entry) return null;

          let textColor = "#38414A";
          if (entry.value === "Started") textColor = "#EA580C";
          if (entry.value === "Completed") textColor = "#22A06B";

          return (
            <Box key={`item-${index}`} display="flex" alignItems="center" gap={1}>
               <Box w="8px" h="8px" borderRadius="full" bg={entry.color} />
               <Text color="var(--zenboards-gray-color)" fontSize="0.75rem">
                {entry.value}
              </Text>
            </Box>
          );
        })}
      </Box>
    );
  };

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <Box
        bg="white"
        p={2}
        border="1px solid #ddd"
        borderRadius="md"
        fontSize="0.75rem"
      >
        {payload.map((entry, index) => (
          <Flex key={index} alignItems="center" gap={2}>
            <Box w="4px" h="12px" bg={entry.color} borderRadius='999px'/>
            <Flex color='vaer(--zenboards-font-black)'> 
              <Text fontSize="0.75rem" gap={1}>
              {entry.name}:</Text>
            </Flex>
            <Text fontSize="0.875rem" fontWeight='500' gap={1}>
            {entry.value}
            </Text>
          </Flex>
        ))}
      </Box>
    );
  }
  return null;
};

  return (
    <Box padding='0px 12px 16px 12px'>
      <Box h="300px" border="1px solid var(--zenboards-border-color)" borderRadius='4px'>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lineData}>
            <Legend content={renderLegend} verticalAlign="top" align="left" />

            <XAxis axisLine={false} tick={false} />
<YAxis
  type="number"
  orientation="right"
  ticks={[5, 10, 20, 30, 40, 50]}
  domain={[5, 50]}
  axisLine={false}
  tickLine={false}
  stroke="var(--zenboards-border-color)"
  scale="linear"
  allowDecimals={false}
  tick={({ x, y, payload }) => (
    <text
      x={x + 10}
      y={y}
      textAnchor="middle"
      fill="var(--zenboards-font-black)"
      fontSize="0.75rem"
      dy={4}
    >
      {payload.value}
    </text>
  )}
/>

<CartesianGrid
  vertical={false}
  stroke="var(--zenboards-border-color)"
  strokeDasharray="0"
  horizontal={true}
/>

            <Tooltip content={<CustomTooltip />} />

            <Line type="linear" dataKey="Total" stroke="#000000" strokeWidth={0.5} dot={false} />
            <Line type="linear" dataKey="Started" stroke="red" strokeWidth={0.5} dot={false} />
            <Line type="linear" dataKey="Completed" stroke="green" strokeWidth={0.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
};

export default SprintChart;
