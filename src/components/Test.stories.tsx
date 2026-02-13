import type { Meta, StoryObj } from "@storybook/react";
import Test from "./Test";

const meta: Meta<typeof Test> = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: { type: "text" },
      description: "Title text for the first header",
    },
    header: {
      control: { type: "text" },
      description: "Main header text",
    },
    buttonLabel: {
      control: { type: "text" },
      description: "Button label text",
    },
    secondaryHeader: {
      control: { type: "text" },
      description: "Secondary header text",
    },
    onButtonClick: {
      action: "clicked",
      description: "Click handler for the button",
    },
    className: {
      control: { type: "text" },
      description: "Additional className for the container",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Test>;

/**
 * Default Test component with all default values.
 * Shows the component as it appears when used without any props.
 */
export const Default: Story = {
  args: {
    title: "edit text",
    header: "Header 1",
    buttonLabel: "Small Button",
    secondaryHeader: "Header 1",
  },
};

/**
 * Test component with customized text content.
 * Demonstrates the component with meaningful, custom content.
 */
export const CustomContent: Story = {
  args: {
    title: "Welcome",
    header: "Main Dashboard",
    buttonLabel: "Get Started",
    secondaryHeader: "Quick Actions",
  },
};

/**
 * Test component with button interaction.
 * Shows the component with an interactive button demonstrating the onButtonClick functionality.
 */
export const Interactive: Story = {
  args: {
    title: "Interactive Demo",
    header: "Click the Button",
    buttonLabel: "Click Me",
    secondaryHeader: "Action Complete",
    onButtonClick: () => alert("Button clicked!"),
  },
};
