import type { Meta, StoryObj } from "@storybook/react-vite"
import { Alert, AlertTitle, AlertDescription, AlertAction } from "../src/components/ui/alert"
import { InfoIcon, AlertTriangleIcon, CheckCircleIcon } from "lucide-react"
import { Button } from "../src/components/ui/button"

const meta: Meta = {
  title: "Components/Alert",
  component: Alert,
  tags: ["autodocs"],
}
export default meta

type Story = StoryObj

export const Default: Story = {
  render: () => (
    <Alert className="max-w-sm">
      <InfoIcon />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>You can add components to your app using the CLI.</AlertDescription>
    </Alert>
  ),
}

export const Destructive: Story = {
  render: () => (
    <Alert variant="destructive" className="max-w-sm">
      <AlertTriangleIcon />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>Your session has expired. Please log in again.</AlertDescription>
    </Alert>
  ),
}

export const WithAction: Story = {
  render: () => (
    <Alert className="max-w-sm">
      <CheckCircleIcon />
      <AlertTitle>Success</AlertTitle>
      <AlertDescription>Your changes have been saved.</AlertDescription>
      <AlertAction>
        <Button variant="outline" size="sm">Undo</Button>
      </AlertAction>
    </Alert>
  ),
}
