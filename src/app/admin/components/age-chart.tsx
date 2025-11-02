'use client'

import { Flex } from '@/components/client/flex'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts'
import { TTotalByAge } from './dashboard'

export default function AgeChart({ data }: { data: TTotalByAge[] | boolean }) {
  if (!Array.isArray(data)) return <></>

  const chartData = data.map((item) => {
    return {
      name: `${item.userAge} anos`,
      age: item.userAge,
      total: item.count.toString()
    }
  })

  return (
    <Flex className="h-[300px] w-full rounded">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          width={500}
          height={300}
          data={chartData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="total" stackId="a" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </Flex>
  )
}
