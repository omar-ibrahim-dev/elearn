"use client";
import {
  createTheme,
  Button,
  Badge,
  Chip,
  Card,
  TextInput,
  Select,
  Modal,
  Drawer,
  Progress,
  Tabs,
  type MantineColorsTuple,
} from "@mantine/core";

const green: MantineColorsTuple = [
  "#ECFDF5",
  "#D1FAE5",
  "#A7F3D0",
  "#6EE7B7",
  "#34D399",
  "#10B981",
  "#059669",
  "#047857",
  "#065F46",
  "#064E3B",
];
const honey: MantineColorsTuple = [
  "#FFFBF0",
  "#FFF4DC",
  "#FCE3A8",
  "#FCD58A",
  "#F8C96A",
  "#F6BE4F",
  "#E2A73A",
  "#B9852A",
  "#8A5A00",
  "#3D2A05",
];

const inputStyles = { input: { borderColor: "#7E8A82" } };

export const theme = createTheme({
  primaryColor: "green",
  primaryShade: 7,
  colors: { green, honey },
  fontFamily: "var(--font-inter), system-ui, sans-serif",
  black: "#12251E",
  defaultRadius: "md",
  radius: { xs: "6px", sm: "10px", md: "16px", lg: "20px", xl: "24px" },
  spacing: { xs: "8px", sm: "12px", md: "16px", lg: "24px", xl: "32px" },
  shadows: {
    md: "0 1px 2px rgba(18,37,30,.05), 0 12px 28px -14px rgba(18,37,30,.18)",
    lg: "0 2px 6px rgba(18,37,30,.06), 0 28px 56px -20px rgba(18,37,30,.28)",
  },
  headings: {
    fontFamily: "var(--font-inter), system-ui, sans-serif",
    fontWeight: "700",
    sizes: {
      h1: { fontSize: "40px", lineHeight: "48px", fontWeight: "800" },
      h2: { fontSize: "36px", lineHeight: "44px", fontWeight: "800" },
      h3: { fontSize: "24px", lineHeight: "32px" },
      h4: { fontSize: "20px", lineHeight: "28px" },
      h5: { fontSize: "18px", lineHeight: "26px", fontWeight: "600" },
      h6: { fontSize: "16px", lineHeight: "24px" },
    },
  },
  other: {
    bg: "#F7F6F1",
    surface: "#FFFFFF",
    surfaceSubtle: "#F1EFE7",
    border: "#E5E1D6",
    text: "#34453E",
    textMuted: "#5E6C65",
    heading: "#12251E",
    forest: "#0B2B22",
    onForest: "#C9DAD2",
    honeyInk: "#8A5A00",
    gradientBrand: "linear-gradient(135deg, #065F46, #059669)",
    gradientForest: "linear-gradient(135deg, #0B2B22, #064E3B 55%, #047857)",
  },
  components: {
    Button: Button.extend({
      defaultProps: { radius: 999 },
      styles: { root: { fontWeight: 700 } },
    }),
    Badge: Badge.extend({ defaultProps: { radius: 999 } }),
    Chip: Chip.extend({ defaultProps: { radius: 999 } }),
    Card: Card.extend({
      defaultProps: { radius: "md", shadow: "md", withBorder: true },
      styles: { root: { borderColor: "#E5E1D6" } },
    }),
    TextInput: TextInput.extend({
      defaultProps: { radius: "sm" },
      styles: inputStyles,
    }),
    Select: Select.extend({
      defaultProps: { radius: "sm" },
      styles: inputStyles,
    }),
    Modal: Modal.extend({
      defaultProps: {
        radius: "lg",
        shadow: "lg",
        overlayProps: { color: "#0B1C16", backgroundOpacity: 0.55 },
      },
    }),
    Drawer: Drawer.extend({
      defaultProps: {
        radius: "xl",
        overlayProps: { color: "#0B1C16", backgroundOpacity: 0.55 },
      },
    }),
    Progress: Progress.extend({
      defaultProps: { radius: 999 },
      styles: { root: { backgroundColor: "#E5E1D6" } },
    }),
    Tabs: Tabs.extend({ defaultProps: { color: "green" } }),
  },
});
