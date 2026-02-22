import type { Meta, StoryObj } from "@storybook/react-vite"
import { Item, ItemContent, ItemTitle, ItemDescription, ItemGroup } from "../src/components/ui/item"
import { Avatar, AvatarFallback } from "../src/components/ui/avatar"

const meta: Meta = {
  title: "Components/Item",
  component: Item,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => (
    <ItemGroup className="max-w-sm">
      <Item>
        <Avatar><AvatarFallback>AB</AvatarFallback></Avatar>
        <ItemContent>
          <ItemTitle>Alice Brown</ItemTitle>
          <ItemDescription>Software Engineer</ItemDescription>
        </ItemContent>
      </Item>
      <Item>
        <Avatar><AvatarFallback>CD</AvatarFallback></Avatar>
        <ItemContent>
          <ItemTitle>Charlie Davis</ItemTitle>
          <ItemDescription>Product Designer</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
}
