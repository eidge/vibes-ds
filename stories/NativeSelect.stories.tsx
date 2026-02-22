import type { Meta, StoryObj } from "@storybook/react-vite"
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "../src/components/ui/native-select"

const meta: Meta = {
  title: "Components/NativeSelect",
  component: NativeSelect,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => (
    <NativeSelect className="w-[180px]">
      <NativeSelectOptGroup label="Fruits">
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
        <NativeSelectOption value="orange">Orange</NativeSelectOption>
      </NativeSelectOptGroup>
    </NativeSelect>
  ),
}
