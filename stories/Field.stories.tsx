import type { Meta, StoryObj } from "@storybook/react-vite"
import { Field, FieldLabel, FieldDescription, FieldError } from "../src/components/ui/field"
import { Input } from "../src/components/ui/input"

const meta: Meta = {
  title: "Components/Field",
  component: Field,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => (
    <Field className="max-w-sm">
      <FieldLabel>Email</FieldLabel>
      <Input type="email" placeholder="you@example.com" />
      <FieldDescription>We'll never share your email.</FieldDescription>
    </Field>
  ),
}

export const WithError: Story = {
  render: () => (
    <Field className="max-w-sm">
      <FieldLabel>Email</FieldLabel>
      <Input type="email" placeholder="you@example.com" aria-invalid />
      <FieldError>Please enter a valid email address.</FieldError>
    </Field>
  ),
}
