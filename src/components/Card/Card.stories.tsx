import type { Meta, StoryObj } from "@storybook/react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./Card";
import { Button } from "../Button";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outlined", "elevated"],
    },
    padding: {
      control: "select",
      options: ["none", "sm", "md", "lg"],
    },
    interactive: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} className="w-[350px]">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>
          Card description goes here. This provides context about the card
          content.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-secondary-600">
          This is the main content area of the card. You can put any content
          here including text, images, or other components.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="outline" size="sm">
          Cancel
        </Button>
        <Button size="sm">Save</Button>
      </CardFooter>
    </Card>
  ),
  args: {
    variant: "default",
    padding: "md",
  },
};

export const Outlined: Story = {
  render: (args) => (
    <Card {...args} className="w-[350px]">
      <CardHeader>
        <CardTitle>Outlined Card</CardTitle>
        <CardDescription>A card with an outlined border style.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-secondary-600">
          Outlined cards are useful when you want a lighter visual weight.
        </p>
      </CardContent>
    </Card>
  ),
  args: {
    variant: "outlined",
    padding: "md",
  },
};

export const Elevated: Story = {
  render: (args) => (
    <Card {...args} className="w-[350px]">
      <CardHeader>
        <CardTitle>Elevated Card</CardTitle>
        <CardDescription>A card with shadow elevation.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-secondary-600">
          Elevated cards stand out from the background with a subtle shadow.
        </p>
      </CardContent>
    </Card>
  ),
  args: {
    variant: "elevated",
    padding: "md",
  },
};

export const Interactive: Story = {
  render: (args) => (
    <Card {...args} className="w-[350px]">
      <CardHeader>
        <CardTitle>Interactive Card</CardTitle>
        <CardDescription>
          Hover over this card to see the effect.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-secondary-600">
          Interactive cards respond to hover with a subtle lift animation.
        </p>
      </CardContent>
    </Card>
  ),
  args: {
    variant: "elevated",
    interactive: true,
    padding: "md",
  },
};

export const WithImage: Story = {
  render: (args) => (
    <Card {...args} className="w-[350px]">
      <div className="aspect-video bg-gradient-to-br from-primary-400 to-primary-600" />
      <div className="p-6">
        <CardHeader>
          <CardTitle>Card with Image</CardTitle>
          <CardDescription>
            Cards can include images at the top.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-secondary-600">
            The image area uses a gradient placeholder.
          </p>
        </CardContent>
      </div>
    </Card>
  ),
  args: {
    variant: "default",
    padding: "none",
  },
};

export const CardGrid: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      {[1, 2, 3].map((i) => (
        <Card key={i} variant="elevated" interactive className="w-[250px]">
          <div className="aspect-video bg-gradient-to-br from-secondary-200 to-secondary-400" />
          <div className="p-4">
            <CardHeader>
              <CardTitle className="text-lg">Card {i}</CardTitle>
              <CardDescription>Card description</CardDescription>
            </CardHeader>
          </div>
        </Card>
      ))}
    </div>
  ),
};
