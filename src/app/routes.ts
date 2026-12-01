import React from "react";
import { createBrowserRouter, Navigate } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Works } from "./pages/Works";
import { WorkList } from "./pages/WorkList";
import { WorkDetail } from "./pages/WorkDetail";
import { DesignValue } from "./pages/DesignValue";
import { ExperienceValue } from "./pages/ExperienceValue";
import { Contact } from "./pages/Contact";
import { MotionPrompt } from "./pages/MotionPrompt";
import { Motion100 } from "./pages/Motion100";
import { Inquiry } from "./pages/Inquiry";
import { Tools } from "./pages/Tools";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "works", Component: Works },
      { path: "works/:cat", Component: WorkList },
      { path: "works/:cat/:item", Component: WorkDetail },
      { path: "design-value", Component: DesignValue },
      { path: "experience-value", Component: ExperienceValue },
      { path: "contact", Component: Contact },
      { path: "motion-prompt", Component: MotionPrompt },
      { path: "private/motion-100", Component: Motion100 },
      { path: "motion-100", element: React.createElement(Navigate, { to: "/", replace: true }) },
      { path: "inquiry", Component: Inquiry },
      { path: "tools", Component: Tools },
    ],
  },
]);