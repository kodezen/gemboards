import { Flex, Text, Box } from '@chakra-ui/react';
import { __ } from '@wordpress/i18n';
import React from 'react';
import { Cell, Pie, PieChart, Tooltip, Legend } from 'recharts';

const StatusOverview = () => {
  const data = [
    { name: 'To do', value: 10 },
    { name: 'In progress', value: 20 },
    { name: 'Done', value: 10 },
  ];

  const COLORS_MAP = {
    "To do": "var(--zenboards-border-color)",
    "In progress": "var(--zenboards-primary-color)",
    "Done": "#22A06B",
  };

  const renderCenterLabel = () => {
    const total = data.reduce((sum, entry) => sum + entry.value, 0);
    return (
      <text
        x="120"
        y="200"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        <tspan
          x={120}
          dy="-10"
          style={{ fontSize: '30px', fontWeight: 'bold' }}
        >
          {total}
        </tspan>
        <tspan
          x={120}
          dy="30"
          style={{ fontSize: '16px', fill: '#555'}}
        >
          {__('Total work items' , 'zenboards')}
        </tspan>
      </text>
    );
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const color = COLORS_MAP[payload[0].name];
      return (
        <Box
          background="#FFF"
          border="1px solid #ddd"
          borderRadius="md"
          p={2}
          fontSize="0.75rem"
        >
          <Flex align="center" gap={2}>
            <Box
              w="8px"
              h="8px"
              borderRadius="50%"
              background={color}
            />
            <Text fontSize="0.75rem">{payload[0].name}</Text>
            <Text fontSize="0.875rem" fontWeight="bold">{payload[0].value}</Text>
          </Flex>
        </Box>
      );
    }
    return null;
  };

  const renderLegend = (props) => {
    const { payload } = props;
    return (
      <Box display="flex" flexDirection="column" gap={2} pl={4}>
        {["To do", "In progress", "Done"].map((name, index) => {
          const entry = payload.find(p => p.value === data.find(d => d.name === name)?.value && p.name === name);
          return (
            <Flex key={`item-${index}`} align="center" gap={2}>
              <Box
                w="10px"
                h="10px"
                borderRadius="50%"
                background={COLORS_MAP[name]}
              />
              <Text fontSize="0.75rem">{name}</Text>
              <Text fontSize="0.875rem" fontWeight='500'>{data.find(d => d.name === name)?.value}</Text>
            </Flex>
          );
        })}
      </Box>
    );
  };

  return (
    <Flex
      border="1px soldid var(--zenboards-border-color)"
      flexDirection="column"
      gap={4}
    >
      <Text
        borderBottom="1px solid var(--zenboards-border-color)"
        fontWeight="500"
        padding={4}
      >
        {__('Status overview', 'zenboards')}
      </Text>

      <Flex>
        <PieChart width={400} height={400}>
          <Pie
            data={["To do", "In progress", "Done"].map(name =>
              data.find(d => d.name === name)
            )}
            cx={120}
            cy={200}
            innerRadius={90}
            outerRadius={110}
            fill="#8884d8"
            paddingAngle={0}
            dataKey="value"
            stroke="#fff"
            strokeWidth={0}
            isAnimationActive={false}
            label={renderCenterLabel}
          >
            {["To do", "In progress", "Done"].map((name) => (
              <Cell
                key={`cell-${name}`}
                fill={COLORS_MAP[name]}
              />
            ))}
          </Pie>

          <Tooltip content={<CustomTooltip />} />
          <Legend
            layout="vertical"
            verticalAlign="middle"
            align="right"
            content={renderLegend}
          />
        </PieChart>
      </Flex>
    </Flex>
  );
};

export default StatusOverview;
