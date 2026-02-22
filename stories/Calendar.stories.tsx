import type { Meta, StoryObj } from "@storybook/react-vite"
import { Calendar } from "../src/components/ui/calendar"
import * as React from "react"

const meta: Meta = {
  title: "Components/Calendar",
  component: Calendar,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj

export const Default: Story = {
  render: function CalendarStory() {
    const [date, setDate] = React.useState<Date | undefined>(new Date())
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-md border"
      />
    )
  },
}
