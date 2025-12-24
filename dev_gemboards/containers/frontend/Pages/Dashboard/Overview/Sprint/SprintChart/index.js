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
    { Total:30, Started: 5, Completed: 10 },
    { Total: 30, Started: 5, Completed: 10 },
    { Total: 30, Started: 5, Completed: 10 },
    { Total: 40, Started: 8, Completed: 20 },
    { Total: 40, Started: 10, Completed: 20 },
    { Total: 40, Started: 10, Completed: 20 },
    { Total: 40, Started: 10, Completed: 20 },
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

          let textColor = "var(--gemboards-font-black)";
          if (entry.value === "Started") textColor = "#EA580C";
          if (entry.value === "Completed") textColor = "#22A06B";

          return (
            <Box key={`item-${index}`} display="flex" alignItems="center" gap={1}>
               <Box w="8px" h="8px" borderRadius="full" bg={entry.color} />
               <Text color="var(--gemboards-gray-color)" fontSize="0.75rem">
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
            <Flex color='var(--gemboards-font-black)'> 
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
    <Box padding='0px 16px 16px 16px'>
      <Box h="300px" border="1px solid var(--gemboards-border-color)" borderRadius='4px'>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lineData}>
            <Legend content={renderLegend} verticalAlign="top" align="left" />

            <XAxis axisLine={false} tick={false} />
            <YAxis
              type="number"
              orientation="right"
              domain={[0, 50]} 
              ticks={[5, 10, 15, 20, 25, 30, 35, 40, 45, 50]}  
              axisLine={false}
              tickLine={false}
              textAnchor="start"
              stroke="var(--gemboards-border-color)"
              scale="linear"
              allowDecimals={false}
              tick={({ x, y, payload }) => (
                <text
                  x={x + 5} 
                  y={y}
                  fill="var(--gemboards-font-black)"
                  fontSize="0.75rem"
                  dy={4}
               >
                  {payload.value}
                </text>
                  )}
              />

            <CartesianGrid
               vertical={false}
               stroke="var(--gemboards-border-color)"
               strokeDasharray="0"
               horizontal={true}
            />

            <Tooltip content={<CustomTooltip />} />
            <Line 
               type="linear" 
               dataKey="Total" 
               stroke="var(--gemboards-font-black)" 
               strokeWidth={0.9} 
               dot={false} 
               />
            <Line 
               type="linear" 
               dataKey="Started" 
               stroke="#EA580C" 
               strokeWidth={0.9} 
               dot={false} 
               />
            <Line 
               type="linear"
                dataKey="Completed" 
                stroke="#22A06B" 
                strokeWidth={0.9} 
                dot={false} 
                />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
};

export default SprintChart;
