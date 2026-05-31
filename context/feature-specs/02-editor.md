We need the base chrome components that frame every editor screen -  the top navbar and the left sidebar shell. These will be reused and extended in every chapter that follows.
### Editor navbar

Create `components/editor/editor-navbar.tsx` .

Requirements:

- fixed-height top navbar
- left, center, and right sections
- left, section contains sidebar toggle button.
use `panelLeftOpen` / `PanelLeftClose` icons based on sidebar state
- right section stays empty for now.
- dark background with subtle bottom border

Create `components/editor/project-sidebar.tsx`.

Requirements:

- sidebar should float above the editor canvas
- opening it should not push page content
- slides in from the left
- accepts `isOpen` prop
header with `projects1 title + close button
- shadcn `Tabs`:
    - My Projects
    - Shared
- both tabs show empty placeholder state.
- full-width `Nerw Project` button at the bottom with `plus` icon.

### Dialog Pattern

IUse the exisrting color tokens from `global.css` for dialog styling.

Support:

- title
- description
- footer actions

Do not build actual dialogs yet.

### Check when done

- new components compile without TypeScript errors
- no lint errorrs
- dialog pattern is ready for future use.