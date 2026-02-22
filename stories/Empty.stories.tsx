import type { Meta, StoryObj } from "@storybook/react-vite"
import { Empty, EmptyTitle, EmptyDescription } from "../src/components/ui/empty"
import { InboxIcon } from "lucide-react"

const meta: Meta = {
  title: "Components/Empty",
  component: Empty,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => (
    <Empty className="py-12">
      <InboxIcon className="size-10 text-muted-foreground" />
      <EmptyTitle>No items found</EmptyTitle>
      <EmptyDescription>Get started by creating a new item.</EmptyDescription>
    </Empty>
  ),
}
