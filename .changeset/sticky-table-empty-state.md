---
'@kubed/components': patch
---

Render the `DataTable` empty state inside the table's scroll container, as a row
that spans every column and stays within the visible width. A wide table without
rows now shows its horizontal scrollbar below the empty state instead of between
the header and the empty state, and its header can still be scrolled.
