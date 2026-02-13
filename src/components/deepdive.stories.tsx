import type { Meta, StoryObj } from "@storybook/react";
import { DeepDive } from "./deepdive";

const meta: Meta<typeof DeepDive> = {
  title: "Components/DeepDive",
  component: DeepDive,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "The title displayed at the top of the component",
    },
    content: {
      control: { type: "text" },
      description: "Text content displayed below the title",
    },
    children: {
      control: { type: "text" },
      description: "Rich content or components to display",
    },
  },
};

export default meta;
type Story = StoryObj<typeof DeepDive>;

/**
 * Default state with the default title 'Deep Dive'
 * Shows the component with its default title and no content
 */
export const Default: Story = {
  args: {},
};

/**
 * Component with custom title and text content
 * Demonstrates the component with both custom title and content text
 */
export const WithCustomTitleAndContent: Story = {
  args: {
    title: "Advanced React Patterns",
    content:
      "This section explores advanced patterns in React development including render props, compound components, and custom hooks that can help you build more maintainable and reusable components.",
  },
};

/**
 * Component using children for rich content instead of plain text
 * Shows how to use the children prop for more complex content structures
 */
export const WithRichContent: Story = {
  args: {
    title: "Component Architecture",
  },
  argTypes: {
    content: {
      table: {
        disable: true,
      },
    },
  },
  render: (args) => (
    <DeepDive {...args}>
      <div>
        <p className="mb-3 text-gray-600">This deep dive covers:</p>
        <ul className="mb-3 list-inside list-disc space-y-1 text-gray-600">
          <li>Component composition patterns</li>
          <li>State management strategies</li>
          <li>Performance optimization techniques</li>
        </ul>
        <p className="text-gray-600">
          Each topic includes practical examples and best practices.
        </p>
      </div>
    </DeepDive>
  ),
};

/**
 * Component with content but no title displayed
 * Demonstrates the component when title is empty or not provided
 */
export const ContentWithoutTitle: Story = {
  args: {
    title: "",
    content:
      "Sometimes you want to display information without a prominent title. This variation shows how the component adapts when no title is provided, creating a cleaner, more minimal appearance.",
  },
};
