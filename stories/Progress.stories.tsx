import type { Meta, StoryObj } from "@storybook/react-vite"
import { Progress } from "../src/components/ui/progress"

const meta: Meta<typeof Progress> = {
  title: "Components/Progress",
  component: Progress,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj<typeof Progress>

export const Default: Story = {
  render: () => <Progress value={60} className="w-[60%]" />,
}

export const Empty: Story = {
  render: () => <Progress value={0} className="w-[60%]" />,
}

export const Full: Story = {
  render: () => <Progress value={100} className="w-[60%]" />,
}
