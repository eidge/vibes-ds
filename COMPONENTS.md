# @eidge-vibes/ds — Component Reference

> **For LLM agents:** This file contains a complete reference of all components in the @eidge-vibes/ds design system. Each component section includes its import path, exported symbols, props/variants, and usage examples. Use `import { ComponentName } from "@eidge-vibes/ds"` for all components.

## Installation

```bash
npm install @eidge-vibes/ds
```

Consumer must also have `tailwindcss@^4`, `react@^18 || ^19`, and `react-dom@^18 || ^19`.

Import the design system CSS in your app entry:

```tsx
import "@eidge-vibes/ds/styles.css"
```

For Tailwind to resolve utility classes used by components, add to your Tailwind content config:

```js
// In your CSS or tailwind config
@source "./node_modules/@eidge-vibes/ds/dist/**/*.js";
```

---

## Utilities

### cn

Merges class names with Tailwind conflict resolution.

```tsx
import { cn } from "@eidge-vibes/ds"

cn("px-2 py-1", conditional && "bg-primary", className)
```

---

## Hooks

### useIsMobile

Returns `true` when the viewport is below the mobile breakpoint (768px).

```tsx
import { useIsMobile } from "@eidge-vibes/ds"

const isMobile = useIsMobile()
```

---

## Accordion

Vertically collapsing content sections.

```tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@eidge-vibes/ds"

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Section Title</AccordionTrigger>
    <AccordionContent>Section content here.</AccordionContent>
  </AccordionItem>
</Accordion>
```

**Props (Accordion):** `type` — `"single"` | `"multiple"`, `collapsible` — boolean, `defaultValue` — string | string[]

---

## Alert

Displays a callout for important information.

**Exports:** `Alert`, `AlertTitle`, `AlertDescription`, `AlertAction`

**Variants:** `default`, `destructive`

```tsx
import { Alert, AlertTitle, AlertDescription } from "@eidge-vibes/ds"

<Alert variant="destructive">
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Something went wrong.</AlertDescription>
</Alert>
```

---

## AlertDialog

A modal dialog that interrupts the user with important content and expects a response.

**Exports:** `AlertDialog`, `AlertDialogTrigger`, `AlertDialogContent`, `AlertDialogHeader`, `AlertDialogTitle`, `AlertDialogDescription`, `AlertDialogFooter`, `AlertDialogAction`, `AlertDialogCancel`, `AlertDialogOverlay`, `AlertDialogPortal`, `AlertDialogMedia`

```tsx
import {
  AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader,
  AlertDialogTitle, AlertDialogDescription, AlertDialogFooter,
  AlertDialogAction, AlertDialogCancel,
} from "@eidge-vibes/ds"

<AlertDialog>
  <AlertDialogTrigger asChild><Button>Delete</Button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
      <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Continue</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

---

## AspectRatio

Displays content within a fixed aspect ratio.

```tsx
import { AspectRatio } from "@eidge-vibes/ds"

<AspectRatio ratio={16 / 9}>
  <img src="..." alt="..." className="object-cover" />
</AspectRatio>
```

---

## Avatar

Displays a user avatar image with a fallback.

**Exports:** `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount`, `AvatarBadge`

```tsx
import { Avatar, AvatarImage, AvatarFallback } from "@eidge-vibes/ds"

<Avatar>
  <AvatarImage src="/avatar.png" alt="User" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
```

---

## Badge

Small status descriptor.

**Variants:** `default`, `secondary`, `destructive`, `outline`, `ghost`, `link`

```tsx
import { Badge } from "@eidge-vibes/ds"

<Badge variant="secondary">New</Badge>
```

---

## Breadcrumb

Navigation breadcrumb trail.

**Exports:** `Breadcrumb`, `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`, `BreadcrumbSeparator`, `BreadcrumbEllipsis`

```tsx
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from "@eidge-vibes/ds"

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>Current</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

---

## Button

Interactive button with multiple variants and sizes.

**Variants:** `default`, `outline`, `secondary`, `ghost`, `destructive`, `link`

**Sizes:** `default`, `xs`, `sm`, `lg`, `icon`, `icon-xs`, `icon-sm`, `icon-lg`

**Props:** `variant`, `size`, `asChild` (boolean — render as child element), `disabled`

```tsx
import { Button } from "@eidge-vibes/ds"

<Button variant="outline" size="sm">Click me</Button>
<Button size="icon"><PlusIcon /></Button>
```

Also exports `buttonVariants` for use with `cva`.

---

## ButtonGroup

Groups multiple buttons together.

**Exports:** `ButtonGroup`, `ButtonGroupSeparator`, `ButtonGroupText`, `buttonGroupVariants`

```tsx
import { ButtonGroup, ButtonGroupSeparator } from "@eidge-vibes/ds"
import { Button } from "@eidge-vibes/ds"

<ButtonGroup>
  <Button variant="outline">Left</Button>
  <ButtonGroupSeparator />
  <Button variant="outline">Right</Button>
</ButtonGroup>
```

---

## Calendar

Date picker calendar. Requires `react-day-picker` and `date-fns` as peer dependencies.

**Exports:** `Calendar`, `CalendarDayButton`

```tsx
import { Calendar } from "@eidge-vibes/ds"

<Calendar mode="single" selected={date} onSelect={setDate} />
```

---

## Card

Container for related content.

**Exports:** `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter`

**Props (Card):** `size` — `"default"` | `"sm"`

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@eidge-vibes/ds"

<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content</CardContent>
  <CardFooter>Footer</CardFooter>
</Card>
```

---

## Carousel

Scrollable carousel. Requires `embla-carousel-react` peer dependency.

**Exports:** `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext`, `useCarousel`, `type CarouselApi`

```tsx
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@eidge-vibes/ds"

<Carousel>
  <CarouselContent>
    <CarouselItem>Slide 1</CarouselItem>
    <CarouselItem>Slide 2</CarouselItem>
  </CarouselContent>
  <CarouselPrevious />
  <CarouselNext />
</Carousel>
```

---

## Chart

Chart components built on Recharts. Requires `recharts` peer dependency.

**Exports:** `ChartContainer`, `ChartTooltip`, `ChartTooltipContent`, `ChartLegend`, `ChartLegendContent`, `ChartStyle`, `type ChartConfig`

```tsx
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@eidge-vibes/ds"

const config: ChartConfig = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
}

<ChartContainer config={config}>
  {/* Recharts components here */}
</ChartContainer>
```

---

## Checkbox

Toggle checkbox input.

```tsx
import { Checkbox } from "@eidge-vibes/ds"

<Checkbox id="terms" />
```

---

## Collapsible

Expandable/collapsible content area.

**Exports:** `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`

```tsx
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@eidge-vibes/ds"

<Collapsible>
  <CollapsibleTrigger>Toggle</CollapsibleTrigger>
  <CollapsibleContent>Hidden content</CollapsibleContent>
</Collapsible>
```

---

## Combobox

Searchable select/autocomplete.

**Exports:** `Combobox`, `ComboboxInput`, `ComboboxContent`, `ComboboxList`, `ComboboxItem`, `ComboboxGroup`, `ComboboxLabel`, `ComboboxCollection`, `ComboboxEmpty`, `ComboboxSeparator`, `ComboboxChips`, `ComboboxChip`, `ComboboxChipsInput`, `ComboboxTrigger`, `ComboboxValue`, `useComboboxAnchor`

```tsx
import { Combobox, ComboboxTrigger, ComboboxValue, ComboboxContent, ComboboxInput, ComboboxList, ComboboxItem, ComboboxEmpty } from "@eidge-vibes/ds"

<Combobox>
  <ComboboxTrigger><ComboboxValue placeholder="Select..." /></ComboboxTrigger>
  <ComboboxContent>
    <ComboboxInput placeholder="Search..." />
    <ComboboxList>
      <ComboboxEmpty>No results.</ComboboxEmpty>
      <ComboboxItem value="option1">Option 1</ComboboxItem>
    </ComboboxList>
  </ComboboxContent>
</Combobox>
```

---

## Command

Command palette / search interface. Requires `cmdk` peer dependency.

**Exports:** `Command`, `CommandDialog`, `CommandInput`, `CommandList`, `CommandEmpty`, `CommandGroup`, `CommandItem`, `CommandShortcut`, `CommandSeparator`

```tsx
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@eidge-vibes/ds"

<Command>
  <CommandInput placeholder="Search..." />
  <CommandList>
    <CommandEmpty>No results.</CommandEmpty>
    <CommandGroup heading="Actions">
      <CommandItem>Action 1</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>
```

---

## ContextMenu

Right-click context menu.

**Exports:** `ContextMenu`, `ContextMenuTrigger`, `ContextMenuContent`, `ContextMenuItem`, `ContextMenuCheckboxItem`, `ContextMenuRadioItem`, `ContextMenuLabel`, `ContextMenuSeparator`, `ContextMenuShortcut`, `ContextMenuGroup`, `ContextMenuPortal`, `ContextMenuSub`, `ContextMenuSubContent`, `ContextMenuSubTrigger`, `ContextMenuRadioGroup`

```tsx
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from "@eidge-vibes/ds"

<ContextMenu>
  <ContextMenuTrigger>Right click here</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Action</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

---

## Dialog

Modal dialog overlay.

**Exports:** `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose`, `DialogOverlay`, `DialogPortal`

**Props (DialogContent):** `showCloseButton` — boolean (default `true`)
**Props (DialogFooter):** `showCloseButton` — boolean (default `false`)

```tsx
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@eidge-vibes/ds"

<Dialog>
  <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Title</DialogTitle>
      <DialogDescription>Description</DialogDescription>
    </DialogHeader>
    <DialogFooter><Button>Save</Button></DialogFooter>
  </DialogContent>
</Dialog>
```

---

## DirectionProvider

RTL/LTR direction context provider.

```tsx
import { DirectionProvider, useDirection } from "@eidge-vibes/ds"

<DirectionProvider dir="rtl">...</DirectionProvider>
```

---

## Drawer

Bottom sheet drawer. Requires `vaul` peer dependency.

**Exports:** `Drawer`, `DrawerTrigger`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerDescription`, `DrawerFooter`, `DrawerClose`, `DrawerPortal`, `DrawerOverlay`

```tsx
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerFooter } from "@eidge-vibes/ds"

<Drawer>
  <DrawerTrigger asChild><Button>Open</Button></DrawerTrigger>
  <DrawerContent>
    <DrawerHeader><DrawerTitle>Title</DrawerTitle></DrawerHeader>
    <DrawerFooter><Button>Submit</Button></DrawerFooter>
  </DrawerContent>
</Drawer>
```

---

## DropdownMenu

Dropdown menu triggered by a button.

**Exports:** `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuGroup`, `DropdownMenuLabel`, `DropdownMenuItem`, `DropdownMenuCheckboxItem`, `DropdownMenuRadioGroup`, `DropdownMenuRadioItem`, `DropdownMenuSeparator`, `DropdownMenuShortcut`, `DropdownMenuSub`, `DropdownMenuSubTrigger`, `DropdownMenuSubContent`, `DropdownMenuPortal`

```tsx
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@eidge-vibes/ds"

<DropdownMenu>
  <DropdownMenuTrigger asChild><Button>Open</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Settings</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

---

## Empty

Empty state placeholder.

**Exports:** `Empty`, `EmptyHeader`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`, `EmptyMedia`

```tsx
import { Empty, EmptyTitle, EmptyDescription } from "@eidge-vibes/ds"

<Empty>
  <EmptyTitle>No items found</EmptyTitle>
  <EmptyDescription>Get started by creating a new item.</EmptyDescription>
</Empty>
```

---

## Field

Form field wrapper with label, description, and error.

**Exports:** `Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup`, `FieldLegend`, `FieldSeparator`, `FieldSet`, `FieldContent`, `FieldTitle`

```tsx
import { Field, FieldLabel, FieldDescription, FieldError } from "@eidge-vibes/ds"

<Field>
  <FieldLabel>Email</FieldLabel>
  <Input type="email" />
  <FieldDescription>We'll never share your email.</FieldDescription>
  <FieldError>Invalid email.</FieldError>
</Field>
```

---

## HoverCard

Card shown on hover.

**Exports:** `HoverCard`, `HoverCardTrigger`, `HoverCardContent`

```tsx
import { HoverCard, HoverCardTrigger, HoverCardContent } from "@eidge-vibes/ds"

<HoverCard>
  <HoverCardTrigger>Hover me</HoverCardTrigger>
  <HoverCardContent>Card content</HoverCardContent>
</HoverCard>
```

---

## Input

Text input field.

```tsx
import { Input } from "@eidge-vibes/ds"

<Input type="email" placeholder="Email" />
```

---

## InputGroup

Groups an input with addons (icons, buttons, text).

**Exports:** `InputGroup`, `InputGroupAddon`, `InputGroupButton`, `InputGroupText`, `InputGroupInput`, `InputGroupTextarea`

```tsx
import { InputGroup, InputGroupInput, InputGroupText } from "@eidge-vibes/ds"

<InputGroup>
  <InputGroupText><SearchIcon /></InputGroupText>
  <InputGroupInput placeholder="Search..." />
</InputGroup>
```

---

## InputOTP

One-time password input. Requires `input-otp` peer dependency.

**Exports:** `InputOTP`, `InputOTPGroup`, `InputOTPSlot`, `InputOTPSeparator`

```tsx
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from "@eidge-vibes/ds"

<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>
```

---

## Item

List item with media, content, and actions.

**Exports:** `Item`, `ItemMedia`, `ItemContent`, `ItemActions`, `ItemGroup`, `ItemSeparator`, `ItemTitle`, `ItemDescription`, `ItemHeader`, `ItemFooter`

```tsx
import { Item, ItemContent, ItemTitle, ItemDescription, ItemGroup } from "@eidge-vibes/ds"

<ItemGroup>
  <Item>
    <ItemContent>
      <ItemTitle>Title</ItemTitle>
      <ItemDescription>Description</ItemDescription>
    </ItemContent>
  </Item>
</ItemGroup>
```

---

## Kbd

Keyboard shortcut indicator.

**Exports:** `Kbd`, `KbdGroup`

```tsx
import { Kbd, KbdGroup } from "@eidge-vibes/ds"

<KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>
```

---

## Label

Form label.

```tsx
import { Label } from "@eidge-vibes/ds"

<Label htmlFor="email">Email</Label>
```

---

## Menubar

Horizontal menu bar.

**Exports:** `Menubar`, `MenubarMenu`, `MenubarTrigger`, `MenubarContent`, `MenubarItem`, `MenubarSeparator`, `MenubarLabel`, `MenubarGroup`, `MenubarShortcut`, `MenubarCheckboxItem`, `MenubarRadioGroup`, `MenubarRadioItem`, `MenubarSub`, `MenubarSubTrigger`, `MenubarSubContent`, `MenubarPortal`

```tsx
import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from "@eidge-vibes/ds"

<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New Tab</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>
```

---

## NativeSelect

Browser-native select element.

**Exports:** `NativeSelect`, `NativeSelectOptGroup`, `NativeSelectOption`

```tsx
import { NativeSelect, NativeSelectOption } from "@eidge-vibes/ds"

<NativeSelect>
  <NativeSelectOption value="a">Option A</NativeSelectOption>
  <NativeSelectOption value="b">Option B</NativeSelectOption>
</NativeSelect>
```

---

## NavigationMenu

Site navigation with dropdowns.

**Exports:** `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuContent`, `NavigationMenuTrigger`, `NavigationMenuLink`, `NavigationMenuIndicator`, `NavigationMenuViewport`, `navigationMenuTriggerStyle`

```tsx
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink } from "@eidge-vibes/ds"

<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuTrigger>Menu</NavigationMenuTrigger>
      <NavigationMenuContent>
        <NavigationMenuLink href="/docs">Documentation</NavigationMenuLink>
      </NavigationMenuContent>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```

---

## Pagination

Page navigation controls.

**Exports:** `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationEllipsis`

```tsx
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext } from "@eidge-vibes/ds"

<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
    <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
    <PaginationItem><PaginationNext href="#" /></PaginationItem>
  </PaginationContent>
</Pagination>
```

---

## Popover

Floating content panel.

**Exports:** `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverAnchor`, `PopoverHeader`, `PopoverTitle`, `PopoverDescription`

```tsx
import { Popover, PopoverTrigger, PopoverContent } from "@eidge-vibes/ds"

<Popover>
  <PopoverTrigger asChild><Button>Open</Button></PopoverTrigger>
  <PopoverContent>Popover content</PopoverContent>
</Popover>
```

---

## Progress

Progress bar indicator.

```tsx
import { Progress } from "@eidge-vibes/ds"

<Progress value={60} />
```

---

## RadioGroup

Radio button group.

**Exports:** `RadioGroup`, `RadioGroupItem`

```tsx
import { RadioGroup, RadioGroupItem } from "@eidge-vibes/ds"

<RadioGroup defaultValue="option-one">
  <RadioGroupItem value="option-one" id="r1" />
  <RadioGroupItem value="option-two" id="r2" />
</RadioGroup>
```

---

## Resizable

Resizable panel layout. Requires `react-resizable-panels` peer dependency.

**Exports:** `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`

```tsx
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@eidge-vibes/ds"

<ResizablePanelGroup direction="horizontal">
  <ResizablePanel>Panel One</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel>Panel Two</ResizablePanel>
</ResizablePanelGroup>
```

---

## ScrollArea

Custom scrollbar container.

**Exports:** `ScrollArea`, `ScrollBar`

```tsx
import { ScrollArea } from "@eidge-vibes/ds"

<ScrollArea className="h-72 w-48 rounded-md border">
  <div className="p-4">Scrollable content...</div>
</ScrollArea>
```

---

## Select

Styled select dropdown.

**Exports:** `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectGroup`, `SelectLabel`, `SelectItem`, `SelectSeparator`, `SelectScrollUpButton`, `SelectScrollDownButton`

```tsx
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@eidge-vibes/ds"

<Select>
  <SelectTrigger><SelectValue placeholder="Pick one" /></SelectTrigger>
  <SelectContent>
    <SelectItem value="a">Option A</SelectItem>
    <SelectItem value="b">Option B</SelectItem>
  </SelectContent>
</Select>
```

---

## Separator

Visual divider line.

**Props:** `orientation` — `"horizontal"` | `"vertical"`

```tsx
import { Separator } from "@eidge-vibes/ds"

<Separator />
<Separator orientation="vertical" />
```

---

## Sheet

Side panel overlay.

**Exports:** `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetDescription`, `SheetFooter`, `SheetClose`

```tsx
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from "@eidge-vibes/ds"

<Sheet>
  <SheetTrigger asChild><Button>Open</Button></SheetTrigger>
  <SheetContent>
    <SheetHeader><SheetTitle>Title</SheetTitle></SheetHeader>
  </SheetContent>
</Sheet>
```

---

## Sidebar

App sidebar navigation. Complex component with many sub-components.

**Exports:** `SidebarProvider`, `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarFooter`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarGroupAction`, `SidebarGroupContent`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`, `SidebarMenuAction`, `SidebarMenuBadge`, `SidebarMenuSkeleton`, `SidebarMenuSub`, `SidebarMenuSubItem`, `SidebarMenuSubButton`, `SidebarInput`, `SidebarInset`, `SidebarRail`, `SidebarSeparator`, `SidebarTrigger`, `useSidebar`

```tsx
import { SidebarProvider, Sidebar, SidebarContent, SidebarGroup, SidebarGroupLabel, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@eidge-vibes/ds"

<SidebarProvider>
  <Sidebar>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Navigation</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>Dashboard</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
</SidebarProvider>
```

---

## Skeleton

Loading placeholder animation.

```tsx
import { Skeleton } from "@eidge-vibes/ds"

<Skeleton className="h-4 w-[250px]" />
```

---

## Slider

Range slider input.

```tsx
import { Slider } from "@eidge-vibes/ds"

<Slider defaultValue={[50]} max={100} step={1} />
```

---

## Sonner (Toaster)

Toast notifications. Requires `sonner` peer dependency.

**Export:** `Toaster`

```tsx
import { Toaster } from "@eidge-vibes/ds"
import { toast } from "sonner"

// In your app layout:
<Toaster />

// To show a toast:
toast("Event created", { description: "Details here" })
```

---

## Spinner

Loading spinner animation.

```tsx
import { Spinner } from "@eidge-vibes/ds"

<Spinner />
```

---

## Switch

Toggle switch input.

```tsx
import { Switch } from "@eidge-vibes/ds"

<Switch id="mode" />
```

---

## Table

Data table.

**Exports:** `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableHead`, `TableRow`, `TableCell`, `TableCaption`

```tsx
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@eidge-vibes/ds"

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Email</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Alice</TableCell>
      <TableCell>alice@example.com</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

---

## Tabs

Tabbed content panels.

**Exports:** `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`, `tabsListVariants`

**TabsList variants:** `default`, `line`

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@eidge-vibes/ds"

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```

---

## Textarea

Multi-line text input.

```tsx
import { Textarea } from "@eidge-vibes/ds"

<Textarea placeholder="Type here..." />
```

---

## Toggle

Two-state toggle button.

**Variants:** `default`, `outline`

**Sizes:** `default`, `sm`, `lg`

```tsx
import { Toggle } from "@eidge-vibes/ds"
import { BoldIcon } from "lucide-react"

<Toggle aria-label="Toggle bold"><BoldIcon /></Toggle>
```

Also exports `toggleVariants`.

---

## ToggleGroup

Group of toggle buttons.

**Exports:** `ToggleGroup`, `ToggleGroupItem`

```tsx
import { ToggleGroup, ToggleGroupItem } from "@eidge-vibes/ds"

<ToggleGroup type="single">
  <ToggleGroupItem value="a">A</ToggleGroupItem>
  <ToggleGroupItem value="b">B</ToggleGroupItem>
</ToggleGroup>
```

---

## Tooltip

Hover tooltip.

**Exports:** `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent`

**Note:** Wrap your app with `<TooltipProvider>` once.

```tsx
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@eidge-vibes/ds"

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild><Button>Hover</Button></TooltipTrigger>
    <TooltipContent><p>Tooltip text</p></TooltipContent>
  </Tooltip>
</TooltipProvider>
```

---

## Theme Configuration

This design system uses the **Lyra** style with a **yellow** primary color on a **zinc** base. Colors are defined as CSS custom properties using the OKLCH color space.

**Key design tokens (light mode):**
- `--primary`: yellow (`oklch(0.852 0.199 91.936)`)
- `--background`: white
- `--foreground`: near-black zinc
- `--destructive`: red
- `--radius`: `0.625rem`
- `--font-sans`: Public Sans

The full theme is in `@eidge-vibes/ds/styles.css`. Override any CSS variable to customize.
