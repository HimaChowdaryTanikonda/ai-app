# Configuration Driven Application Runtime

## Overview

This project is a configuration-driven frontend runtime that generates user interfaces directly from JSON configuration. Instead of hardcoding forms, dashboards, tables, and layouts, the application interprets configuration data at runtime and renders the appropriate UI components.

The goal of the project is to demonstrate how a single configuration source can drive different application views while remaining resilient to incomplete or invalid schemas.

---

## Key Features

### Dynamic UI Rendering

The application renders interfaces based entirely on configuration files. Supported component types include:

* Input Fields
* Buttons
* Statistics Cards
* Data Tables
* Grid Layouts

New components can be added by extending the component registry without changing the rendering engine.

### Interactive Builder

The Builder allows users to:

* Edit JSON configurations
* Load predefined templates
* Add components dynamically
* View live previews
* Inspect component hierarchy
* Validate configurations in real time

### Playground

The Playground provides examples of different configurations and demonstrates how the runtime behaves with:

* Forms
* Dashboards
* Tables
* Layouts
* Invalid Configurations

### Configuration Validation

The runtime validates incoming configurations before rendering.

It handles:

* Missing fields
* Unknown component types
* Invalid values
* Incomplete schemas

Default values are automatically applied where possible, and unsupported components fall back to a safe error component instead of breaking the application.

---

## Architecture

The application follows a simple runtime architecture:

```text
Configuration
      ↓
Validator
      ↓
Component Registry
      ↓
Dynamic Renderer
      ↓
Rendered UI
```

### Validator

The validator is responsible for:

* Applying default values
* Handling incomplete configurations
* Detecting unsupported component types
* Ensuring safe rendering

### Component Registry

The registry maps configuration types to React components.

Example:

```text
input      → InputComponent
button     → ButtonComponent
stats      → StatsCard
table      → TableComponent
layoutGrid → LayoutGrid
```

### Dynamic Renderer

The renderer reads configuration data and dynamically resolves components using the registry. This allows the application to remain flexible and extensible as new component types are introduced.

---

## Reliability

The runtime is designed to remain stable even when configurations contain errors.

Examples include:

### Missing Properties

Input:

```json
{
  "type": "input"
}
```

The validator automatically supplies default values and renders the component successfully.

### Unknown Components

Input:

```json
{
  "type": "magicBox"
}
```

The runtime displays a fallback component instead of crashing the application.

### Invalid JSON

The Builder displays a validation error and prevents rendering until the configuration becomes valid again.

---

## Generated Views

The project demonstrates how configuration can be used to generate multiple application layers:

* Frontend UI
* API Structure
* Database Structure
* Workflow Definitions

These views are generated from configuration and presented through dedicated pages.

---

## Technologies Used

* Next.js
* React
* TypeScript
* Tailwind CSS

---

## Running the Project

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

---

## Assignment Coverage

### Dynamic Rendering

* Forms
* Dashboards
* Tables
* Layouts

### Frontend Engineering Requirements

* Reusable Components
* Loading States
* Error States
* Responsive Layouts
* Extensible Architecture

### Reliability

* Missing Field Handling
* Unknown Component Handling
* Invalid Configuration Handling
* Graceful Fallback Rendering

The project focuses on demonstrating a robust metadata-driven frontend architecture capable of safely converting configuration into a working application.
