import type { Meta, StoryObj } from "@storybook/react-vite"
import { AspectRatio } from "../src/components/ui/aspect-ratio"

const meta: Meta = {
  title: "Components/AspectRatio",
  component: AspectRatio,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => (
    <div className="w-[450px]">
      <AspectRatio ratio={16 / 9} className="bg-muted rounded-md">
        <div className="flex h-full items-center justify-center text-muted-foreground">
          16:9
        </div>
      </AspectRatio>
    </div>
  ),
}

export const Square: Story = {
  render: () => (
    <div className="w-[200px]">
      <AspectRatio ratio={1} className="bg-muted rounded-md">
        <div className="flex h-full items-center justify-center text-muted-foreground">
          1:1
        </div>
      </AspectRatio>
    </div>
  ),
}
