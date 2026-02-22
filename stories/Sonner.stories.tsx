import type { Meta, StoryObj } from "@storybook/react-vite"
import { Toaster } from "../src/components/ui/sonner"
import { Button } from "../src/components/ui/button"
import { toast } from "sonner"

const meta: Meta = {
  title: "Components/Sonner",
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <>
        <Story />
        <Toaster />
      </>
    ),
  ],
}
export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => (
    <Button
      variant="outline"
      onClick={() =>
        toast("Event has been created", {
          description: "Sunday, December 03, 2023 at 9:00 AM",
        })
      }
    >
      Show Toast
    </Button>
  ),
}
