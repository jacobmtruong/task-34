# Task 33.240 - Refactor State & Props

## Current State Overview

### HomePage.jsx

Stores global application state:

- courses
- searchText
- selectedLevel
- selectedCategory
- activeTab
- selectedCourseIds
- favoriteCourseIds

Purpose:

- Manage course data
- Handle filtering and searching
- Handle selected courses
- Handle favorite courses

---

### StudyTodo.jsx

Stores local state:

- inputValue
- tasks

Purpose:

- Manage study todo list
- Add, complete and remove tasks

---

### QuickActionsPanel.jsx

Stores local state:

- message

Purpose:

- Display learning suggestions based on user selection

---

### ToggleDescription.jsx

Stores local state:

- isExpanded

Purpose:

- Expand and collapse description content

---

## Derived Data

The following values are derived from existing state and are not stored using useState:

- filteredCourses
- displayCourses
- selectedCourses

Reason:

These values can be calculated from existing state and do not require separate storage.

---

## Refactor Summary

Completed improvements:

- Kept global course-related state in HomePage.jsx
- Kept component-specific state inside child components
- Avoided duplicate state
- Used derived values instead of unnecessary useState
- Standardized handler naming:
  - handleAddCourse
  - handleRemoveLastCourse
  - handleToggleSelect
  - handleToggleFavorite

Result:

The application follows React state lifting and props best practices, reducing duplicated logic and improving maintainability.
