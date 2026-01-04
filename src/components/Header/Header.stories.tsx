import type { Meta, StoryObj } from "@storybook/react";
import { Header } from "./Header";
import { Button } from "../Button";
import { Avatar } from "../Avatar";

const meta: Meta<typeof Header> = {
  title: "Components/Header",
  component: Header,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    sticky: {
      control: "boolean",
    },
    bordered: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultNavItems = [
  { label: "Home", href: "/", isActive: true },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const Default: Story = {
  args: {
    navItems: defaultNavItems,
    sticky: true,
    bordered: true,
  },
};

export const WithCustomLogo: Story = {
  args: {
    logo: (
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700" />
        <span className="text-xl font-bold">Acme Inc</span>
      </div>
    ),
    navItems: defaultNavItems,
  },
};

export const WithUserActions: Story = {
  args: {
    navItems: defaultNavItems,
    actions: (
      <div className="flex items-center gap-3">
        <button className="p-2 rounded-lg text-secondary-600 hover:bg-muted">
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
        </button>
        <Avatar
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
          size="sm"
          status="online"
        />
      </div>
    ),
  },
};

export const Minimal: Story = {
  args: {
    logo: <span className="text-xl font-bold">Logo</span>,
    navItems: [
      { label: "Docs", href: "/docs" },
      { label: "Blog", href: "/blog" },
    ],
    actions: <Button size="sm">Download</Button>,
    bordered: false,
  },
};

export const WithScrollContent: Story = {
  render: (args) => (
    <div>
      <Header {...args} />
      <div className="container mx-auto px-4 py-8">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="py-4 border-b border-border">
            <p className="text-lg">
              Scroll down to see the sticky header effect. Content block {i + 1}
            </p>
          </div>
        ))}
      </div>
    </div>
  ),
  args: {
    navItems: defaultNavItems,
    sticky: true,
  },
};
