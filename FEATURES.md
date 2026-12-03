# Excel AI Alt: feature map against Excel for the web

Target: **Excel for the web** (excel.cloud.microsoft, build 16.0.20725.42301), inventoried live on 2026-11-30 / 12-01 from a free personal account, English and Chinese UI (2,176 controls; `bench/excel/EXCEL_INVENTORY.md` in the scratch folder, not in this repo). This app follows the owner's rule: **100% of Excel for the web's layout, minus what needs Microsoft's servers or other people, plus a first-level Claude entry.** Many-users-and-frequent controls run as code; the rest run as code when they are pickers, continuous manipulation, live modes or exact file output (or were already hand-built), otherwise Claude executes them behind the same control.

Implementation values: **CODE** = hand-built, behaves like Excel · **AI** = the control sends a prepared request to Claude, which changes the workbook through the app's tools (`applyOps`: setCells, fillFormula, format, border, merge, insert/delete rows and columns, sort, filter, freeze, conditionalFormat, validation, chart, pivot, table, name, note, link, replace, transform, split, copy, view…); the result is one undo step with a verified change list · **LOCAL** = the networked control's local equivalent in the same slot · **REMOVED** = needs Microsoft's servers or other people; not shown at all (no disabled button) · **OWNER DECIDES** = cannot work inside a browser artifact for a non-network reason; not shown, waiting for the owner.

## Layout map (Excel for the web → Excel AI Alt)

| Region | Excel for the web | Excel AI Alt |
|---|---|---|
| Start page | Welcome hero, Create blank workbook, Upload file, Create with a template (chips + search + carousel), My workbooks (Recent / Favorites / Shared with me, filter, Name · Opened · Owner, row ☆ and …, Show all workbooks), app launcher, account | Same order. Upload file opens a file from this computer; templates are six bundled ones; Recent and Favorites list workbooks saved on this computer; Owner is “Me”. App launcher, account, Shared with me and “Install Microsoft 365 apps” are removed |
| Title bar | App launcher · Excel home link · file name · cloud “Saved” icon · Search (⌥Q) · Buy Microsoft 365 · Settings · account | App icon (opens the start page) · file name (click to rename) · “Saved on this computer” icon with a location flyout (red when the browser refuses storage) · Search (⌥Q, lists every command, falls through to “Ask Claude to …”) · Settings (local pane) |
| Tab row | File (drop-down menu) · Home · Insert · Share · Page Layout · Formulas · Data · Review · View · Help · Draw + contextual Table Design / Chart / PivotTable; right: Comments · Catch up · ✎ Editing ▾ · Share ▾ | Same tabs and contextual tabs (green, shown when a table cell, a chart or a PivotTable cell is selected). Right: Comments (local comments pane) · ✎ Editing ▾ (Editing / Viewing) · green Share ▾ (save a copy / PDF / CSV / copy reference) · **✦ Ask Claude (⌘⇧Y / Ctrl+Shift+Y)** in Copilot's place. Catch up is removed |
| Ribbon | Single Line by default; chevron = Ribbon Display Options (Classic / Single Line; Always show / Show tabs only / Adjust automatically) | Same; Single Line by default, all five options |
| Formula bar | Name Box ▾ · ✕ ✓ fx ▾ · formula · expand ⌄ | Same |
| Grid | Select All, headers, green cell cursor + fill handle, table filter buttons, outline buttons, note/comment corners, chart handles | Same; comments = purple corner, notes = orange corner |
| Right side | Stacked task panes with a tab rail (Format Cells, Conditional Formatting, Name Manager, Chart, PivotTable Fields, …) | Same panes, same stacking rail. The Claude conversation opens in its own panel beside them |
| Bottom | ‹ › ☰ All Sheets, sheet tabs, + · Workbook Statistics · Average / Count / Sum · Customize Status Bar ▾ · keyboard · help · feedback · − 100% ▾ + · full screen | Same, without the feedback button |
| Page Setup | Full-window print preview with a Printer panel | Same (Print uses the browser's print dialog; “Export as PDF” saves a PDF) |

## Owner rules applied that change Excel's own behaviour
- No Copilot exists on the free account the research used; **Ask Claude** sits where Copilot sits (tab row right) and opens with ⌘⇧Y / Ctrl+Shift+Y. ⌘K / Ctrl+K stays Insert link, as in Excel.
- Comments are kept as notes-to-self (one author: you). They are written to .xlsx as notes, so real Excel shows them as notes.
- Show Changes lists the edits made on this computer (from the undo history), with time and cell; Version History is the local history.
- Share (tab, ▾ and File menu) saves or copies on this computer; nothing is uploaded.

## Typical tasks walked from launch to saved result (evidence for the quadrants)
| # | task | controls on the path |
|---|---|---|
| T1 | Budget from scratch | Create blank workbook → type → AutoSum → Accounting → Bold, Fill Color, Borders → Column Width → Rename → Download a Copy |
| T2 | Clean an export | Upload file → Filter → Sort → Remove Duplicates → Split Text to Columns → Find & Replace → Freeze Top Row |
| T3 | Summarize | Format As Table → PivotTable → PivotTable Fields → Column chart → Chart Title / Legend → Export PDF |
| T4 | Review | New Comment / New Note → Previous / Next → Show Changes → Workbook Statistics → Viewing |
| T5 | Print | Set Print Area → Page Setup → Paper size / Orientation / Scaling → Print |
## Counts
| inventory rows | CODE | AI | LOCAL | REMOVED | owner decides | missing (not found by the layout check) |
|---|---|---|---|---|---|---|
| 2176 | 1930 | 30 | 103 | 112 | 1 | 0 |

Quadrants of the kept rows (users / frequency, first estimate from the live research, adjusted where noted): few/occasional: 1144, many/frequent: 254, many/occasional: 665. Many + frequent rows are all CODE. Rows in the other three quadrants are CODE when the filter applies (picker, continuous manipulation, live mode, exact file output) or they were already hand-built; the rest are AI.

## Control inventory (one row per control of Excel for the web, grouped as in the inventory)

Columns: # (inventory order) · name en · name zh (Excel's own zh label; `—` = not captured live, this app uses its own zh) · kind · users/freq · evidence · implementation · note (for AI rows: the tool operations).

### Start page (excel.cloud.microsoft)

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1 | App launcher (9 dots) | 应用启动器 | button | few/occasional | start page, secondary | **REMOVED** | Microsoft 365 app launcher (account portal) |
| 2 | Excel (link to home) | Excel | link | few/occasional | start page, secondary | **LOCAL** | start page of this app |
| 3 | Settings gear | 设置 | button | few/occasional | start page, secondary | **LOCAL** | local Settings pane |
| 4 | Account (initials) | 客户经理 | button | few/occasional | start page, secondary | **REMOVED** | Microsoft account |
| 5 | Create blank workbook | 创建空白工作簿 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 6 | Upload file | 上传文件 | button | many/frequent | first screen of every session | **LOCAL** | opens a file from this computer |
| 7 | Template category chips: Suggested · Budget · Lists · Calendar · Planner · Invoice · Home | 建议 · 预算 · 列表 · 日历 · 计划 · 发票 · 家庭 | chips | few/occasional | start page, secondary | **LOCAL** | six bundled templates, filtered by these chips |
| 8 | Search templates | 搜索模板 | search box | few/occasional | start page, secondary | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 9 | Template carousel (~10 cards) with Next › | 使用模板创建 | carousel | few/occasional | start page, secondary | **LOCAL** | bundled templates |
| 10 | My workbooks tabs: Recent · Favorites · Shared with me | 我的工作簿: 最近 · 收藏夹 · 与我共享的内容 | tabs | many/frequent | first screen of every session | **LOCAL** | Recent and Favorites on this computer; Shared with me removed (other people) |
| 11 | Filter by name or person | 按姓名或人员筛选 | text box | few/occasional | start page, secondary | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 12 | File table columns: Name · Opened ▾ · Owner (N recent files) | 姓名 · 已打开 · 所有者 | table | many/frequent | first screen of every session | **LOCAL** | workbooks saved on this computer; Owner is “Me” |
| 13 | Row hover: More actions … / Favorite ☆ | 更多操作 / 收藏 | buttons | few/occasional | start page, secondary | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 14 | Show all workbooks | 显示所有工作簿 | link | few/occasional | start page, secondary | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 15 | Install Microsoft 365 apps | 安装 Microsoft 365 应用版 | link | few/occasional | start page, secondary | **REMOVED** | store / upsell |

### Title bar

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 16 | App launcher | 应用启动器 | button → dialog | many/occasional | default-visible; a few uses per workbook | **REMOVED** | Microsoft 365 app launcher (account portal) |
| 17 | Excel, click to open Excel home page | Excel，单击以打开 Excel 主页 | link | many/occasional | default-visible; a few uses per workbook | **LOCAL** | opens this app's start page |
| 18 | File name (click to rename) | — | text box | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 19 | Cloud save-status icon (Saved / Saving… / Last saved: Just now) | — | button → flyout | many/occasional | default-visible; a few uses per workbook | **LOCAL** | “Saved on this computer” status; turns red when the browser refuses storage |
| 20 | Search for tools, help, and more (Option + Q) | 搜索工具、帮助等(选项 + Q) | search box | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 21 | Buy Microsoft 365 | 购买 Microsoft 365 | button (upsell) | few/occasional | paid upsell | **REMOVED** | paid upsell |
| 22 | Settings | 设置 | button → pane | many/occasional | default-visible; a few uses per workbook | **LOCAL** | local Settings pane |
| 23 | Account manager | — | button → card | many/occasional | default-visible; a few uses per workbook | **REMOVED** | Microsoft account |

### Title bar/tab row > App launcher

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 24 | Find Microsoft 365 apps | 查找 Microsoft 365应用 | search box | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 25 | Copilot will be opened in new tab | Copilot 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 26 | Outlook will be opened in new tab | Outlook 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 27 | OneDrive will be opened in new tab | OneDrive 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 28 | Clipchamp will be opened in new tab | Clipchamp 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 29 | Designer will be opened in new tab | Designer 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 30 | Word will be opened in new tab | Word 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 31 | Excel will be opened in new tab | Excel 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 32 | PowerPoint will be opened in new tab | PowerPoint 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 33 | OneNote will be opened in new tab | OneNote 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 34 | Forms will be opened in new tab | Forms 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: Microsoft Forms (online service) |
| 35 | Calendar will be opened in new tab | 日历 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 36 | To Do will be opened in new tab | 微软待办 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 37 | Teams will be opened in new tab | Teams 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 38 | More apps will be opened in new tab | 更多应用 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 39 | Document will be opened in new tab | 文档 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 40 | Workbook will be opened in new tab | 工作簿 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 41 | Presentation will be opened in new tab | 演示文稿 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 42 | Survey will be opened in new tab | 调查 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |
| 43 | Create more will be opened in new tab | 创建更多 将在新 | tile | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: account / Microsoft 365 portal |

### Title bar/tab row > Cloud icon

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 44 | OneDrive | — | link | many/occasional | default-visible chrome | **LOCAL** | “Saved on this computer” flyout (This computer › workbook) |
| 45 | Documents | — | link | many/occasional | default-visible chrome | **LOCAL** | “Saved on this computer” flyout (This computer › workbook) |

### Title bar/tab row > Search focus

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 46 | Share | 共享 | submenu ▸ | many/occasional | default-visible chrome | **LOCAL** | Share = save a copy on this computer |
| 47 | Merge Cells | 合并单元格 | menu item | many/occasional | default-visible chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 48 | Font Size: 11 | 字号: 11 | combobox | many/occasional | default-visible chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 49 | Tell us what you think about Search | 表格 | menu item | many/occasional | default-visible chrome | **REMOVED** | feedback to Microsoft |

### Title bar/tab row > Search typed

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 50 | Share | 共享 | submenu ▸ | many/occasional | default-visible chrome | **LOCAL** | Share = save a copy on this computer |
| 51 | Merge Cells | 合并单元格 | menu item | many/occasional | default-visible chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 52 | Tell us what you think about Search | 表格 | menu item | many/occasional | default-visible chrome | **REMOVED** | feedback to Microsoft |

### Title bar/tab row > Settings

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 53 | Settings. Press tab to enter expanded region. | — | button | many/occasional | default-visible chrome | **LOCAL** | local Settings pane |
| 54 | Update accessibility preferences | — | link | many/occasional | default-visible chrome | **REMOVED** | opens the Microsoft account page |
| 55 | Close pane | — | button | many/occasional | default-visible chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Title bar/tab row > Mode menu

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 56 | EditingMake any changes | 编辑进行任何更改 | option (radio) | many/occasional | default-visible chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 57 | ViewingView the file, but make no changes | 查看查看文件但不更改 | option (radio) | many/occasional | default-visible chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 58 | Open in Desktop | 在桌面版中打开 | menu item | many/occasional | default-visible chrome | **REMOVED** | opens the Microsoft desktop app |

### Tab row

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 59 | File | 文件 | button → menu | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 60 | Home | 开始 | tab | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 61 | Insert | 插入 | tab | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 62 | Share | 共享 | tab | many/occasional | default-visible; a few uses per workbook | **LOCAL** | Share tab = save/copy on this computer |
| 63 | Page Layout | 页面布局 | tab | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 64 | Formulas | 公式 | tab | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 65 | Data | 数据 | tab | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 66 | Review | 审阅 | tab | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 67 | View | 视图 | tab | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 68 | Help | 帮助 | tab | many/occasional | default-visible; a few uses per workbook | **LOCAL** | local help |
| 69 | Draw | 绘图 | tab | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 70 | Table Design (contextual: cell in a table) | 表设计 | tab | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 71 | Chart (contextual: chart selected) | 图表 | tab | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 72 | PivotTable (contextual: cell in a PivotTable) | 数据透视表 | tab | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Tab row (right) / ribbon edge

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 73 | Comments | 批注 | toggle → pane | many/occasional | default-visible; a few uses per workbook | **LOCAL** | comments are notes-to-self |
| 74 | Catch up | 跟进 | toggle → pane | many/occasional | default-visible; a few uses per workbook | **REMOVED** | activity of other people |
| 75 | Editing ▾ (mode menu) | — | dropdown | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 76 | Share ▾ | — | split dropdown | many/occasional | default-visible; a few uses per workbook | **LOCAL** | download a copy / PDF / CSV / copy reference |
| 77 | Ribbon Display Options ▾ (chevron, ribbon right end) | — | dropdown | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon Display Options ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 78 | Classic Ribbon | 经典功能区 | option (radio) | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 79 | Single Line Ribbon | 单行功能区 | option (radio) | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 80 | Always show ribbon | 始终显示功能区 | option (radio) | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 81 | Show tabs only | 仅显示选项卡 | option (radio) | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 82 | Adjust automatically | 自动调整 | option (radio) | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home (Single Line ribbon, default)

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 83 | Undo ▾ (split, history) | — | split button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 84 | Clipboard ▾ (Paste, Cut, Copy in one menu) | — | dropdown | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 85 | More Font Styles (Double Underline, Strikethrough, Superscript, Subscript) | — | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 86 | Align ▾ (all 6 alignments + indent + orientation in one menu) | — | dropdown | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 87 | Wrap | — | toggle | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 88 | Merge (split) | — | split button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 89 | Number Format | 数字格式 | combobox | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 90 | More Options (… overflow at right end) | — | dropdown | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Clipboard

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 91 | Paste | 粘贴 | split button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 92 | Cut | 剪切 | button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 93 | Copy | 复制 | button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 94 | Format Painter | 格式刷 | toggle | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Ribbon > Home > Font

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 95 | Font Name | 字体名称 | combobox | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 96 | Font Size | 字号 | combobox | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 97 | Font Size | 字号 | button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 98 | Grow Font | 增大字体 | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 99 | Shrink Font | 缩小字体 | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 100 | Bold | 加粗 | toggle | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 101 | Italic | 倾斜 | toggle | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 102 | Underline | 下划线 | toggle | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 103 | Double Underline | 双下划线 | toggle | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 104 | Strikethrough | 删除线 | toggle | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 105 | Borders | 边框 | split button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 106 | Fill Color Yellow | 填充颜色 黄色 | split button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 107 | Font Color Red | 字体颜色 红色 | split button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Ribbon > Home > Alignment

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 108 | Align Top | 顶端对齐 | toggle | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 109 | Align Middle | 中间对齐 | toggle | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 110 | Align Bottom | 底端对齐 | toggle | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 111 | Align Text Left | 文本左对齐 | toggle | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 112 | Align Text Right | 文本右对齐 | toggle | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 113 | Decrease Indent | 减少缩进 | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 114 | Increase Indent | 增加缩进 | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 115 | Orientation | 方向 | dropdown | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 116 | Wrap Text | 自动换行 | toggle | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 117 | Merge & Center | 合并及居中 | split button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Ribbon > Home > Number

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 118 | Number Format | 数字格式 | combobox | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 119 | Accounting | 会计专用 | dropdown | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 120 | Percentage | 百分比 | button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 121 | Comma | 逗号 | button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 122 | Decrease Decimal | 减少小数位数 | button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 123 | Increase Decimal | 增加小数位数 | button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Ribbon > Home > Styles

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 124 | Conditional Formatting | 条件格式 | dropdown | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 125 | Format As Table | 套用表格格式 | dropdown | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 126 | Cell Styles | 单元格样式 | dropdown | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Cells

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 127 | Insert | 插入 | split button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 128 | Delete | 删除 | split button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 129 | Format | 格式 | dropdown | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Ribbon > Home > Editing

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 130 | AutoSum | 自动求和 | split button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 131 | Clear | 清除 | dropdown | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 132 | Sort & Filter | 排序和筛选 | dropdown | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 133 | Find & Select | 查找和选择 | dropdown | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Ribbon > Home > Add-ins

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 134 | Add-ins | 加载项 | dropdown | many/occasional | default-visible; a few uses per workbook | **REMOVED** | needs Microsoft's servers or other people: Office Store add-ins (online) |

### Ribbon > Home > Paste ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 135 | Paste | 粘贴 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 136 | Values only | 仅值 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 137 | Formulas only | 仅公式 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 138 | Formatting only | 仅格式设置 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 139 | Link to source | 链接到源 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 140 | Keep Source Column Widths | 保留源列宽度 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 141 | Transpose Rows and Columns | 转置行和列 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Borders ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 142 | No Border | 无框线 | option (radio) | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 143 | Bottom Border | 下框线 | option (radio) | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 144 | Top Border | 上框线 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 145 | Left Border | 左框线 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 146 | Right Border | 右框线 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 147 | All Borders | 所有框线 | option (radio) | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 148 | Outside Borders | 外侧框线 | option (radio) | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 149 | Thick Outside Borders | 粗外侧框线 | option (radio) | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 150 | Bottom Double Border | 双下边框 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 151 | Thick Bottom Border | 粗下边框 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 152 | Top and Bottom Border | 上下边框 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 153 | Top and Thick Bottom Border | 上框线和粗下框线 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 154 | Top and Double Bottom Border | 上框线和双下框线 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 155 | Inside Borders | 内部框线 | option (radio) | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 156 | Inside Horizontal Border | 内部横框线 | option (radio) | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 157 | Inside Vertical Border | 内部竖框线 | option (radio) | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 158 | Draw Border | 绘制边框 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 159 | Draw Border Grid | 绘制边框网格 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 160 | Erase Border | 擦除边框 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 161 | Border Color | 边框颜色 | submenu ▸ | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 162 | Border Style | 边框样式 | submenu ▸ | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 163 | More Border Styles | — | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Fill Color Yellow ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 164 | No Fill | 无填充颜色 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 165 | Highlight when... | 突出显示何时... | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 166 | More Colors... | 更多颜色... | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 167 | Eyedropper | 取色器 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 168 | colour swatch grid (70 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Font Color Red ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 169 | Automatic | 自动 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 170 | More Colors... | 更多颜色... | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 171 | Eyedropper | 取色器 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 172 | colour swatch grid (70 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Orientation ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 173 | Diagonal Up (45 deg) | 对角线向上(45 度) | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 174 | Diagonal Down (-45 deg) | 对角线向下(-45 度) | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 175 | Vertical by Letter | 垂直(按字母) | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 176 | Rotate Up (90 deg) | 向上旋转(90 度) | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 177 | Rotate Down (-90 deg) | 向下旋转(-90 度) | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Merge & Center ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 178 | Merge & Center | 合并及居中 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 179 | Merge Across | — | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 180 | Merge Cells | 合并单元格 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 181 | Unmerge Cells | — | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Accounting ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 182 | $ English (United States) | $ 英语(美国) | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 183 | £ English (United Kingdom) | £ 英语(英国) | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 184 | € Euro (€ 123) | € 欧元 (€ 123) | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 185 | ¥ Chinese (Simplified, Mainland China) | ¥ 简体中文(中国大陆) | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 186 | CHF French (Switzerland) | CHF 法语(瑞士) | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 187 | More Accounting Formats... | 其他会计格式... | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Conditional Formatting ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 188 | Highlight Cell Rules | 突出显示单元格规则 | submenu ▸ | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 189 | Top/Bottom Rules | 最前/最后规则 | submenu ▸ | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 190 | Data Bars | 数据条 | submenu ▸ | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 191 | Color Scales | 色阶 | submenu ▸ | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 192 | Icon Sets | 图标集 | submenu ▸ | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 193 | New Rule | 新建规则 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 194 | Clear Rules | 清除规则 | submenu ▸ | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 195 | Manage Rules | 管理规则 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Format As Table ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 196 | Light Gray, Table Style Light 1 | 浅灰色, 表样式 浅色 1 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 197 | Light Blue, Table Style Light 2 | 浅蓝色, 表样式 浅色 2 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 198 | Light Orange, Table Style Light 3 | 浅橙色, 表样式 浅色 3 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 199 | Light Gray, Table Style Light 4 | 浅灰色, 表样式 浅色 4 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 200 | Light Yellow, Table Style Light 5 | 浅黄, 表样式 浅色 5 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 201 | Light Blue, Table Style Light 6 | 浅蓝色, 表样式 浅色 6 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 202 | Light Green, Table Style Light 7 | 浅绿色, 表样式 浅色 7 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 203 | White, Table Style Light 8 | 白色, 表样式 浅色 8 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 204 | Blue, Table Style Light 9 | 蓝色, 表样式 浅色 9 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 205 | Orange, Table Style Light 10 | 橙色, 表样式 浅色 10 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 206 | Gray, Table Style Light 11 | 灰色, 表样式 浅色 11 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 207 | Gold, Table Style Light 12 | 金色, 表样式 浅色 12 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 208 | Blue, Table Style Light 13 | 蓝色, 表样式 浅色 13 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 209 | Green, Table Style Light 14 | 绿色, 表样式 浅色 14 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 210 | Light Gray, Table Style Light 15 | 浅灰色, 表样式 浅色 15 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 211 | Light Blue, Table Style Light 16 | 浅蓝色, 表样式 浅色 16 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 212 | Light Orange, Table Style Light 17 | 浅橙色, 表样式 浅色 17 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 213 | Light Gray, Table Style Light 18 | 浅灰色, 表样式 浅色 18 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 214 | Light Yellow, Table Style Light 19 | 浅黄, 表样式 浅色 19 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 215 | Light Blue, Table Style Light 20 | 浅蓝色, 表样式 浅色 20 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 216 | Light Green, Table Style Light 21 | 浅绿色, 表样式 浅色 21 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 217 | Light Gray, Table Style Medium 1 | 浅灰色, 表样式 中等 1 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 218 | Blue, Table Style Medium 2 | 蓝色, 表样式 中等 2 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 219 | Orange, Table Style Medium 3 | 橙色, 表样式 中等 3 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 220 | Gray, Table Style Medium 4 | 灰色, 表样式 中等 4 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 221 | Gold, Table Style Medium 5 | 金色, 表样式 中等 5 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 222 | Blue, Table Style Medium 6 | 蓝色, 表样式 中等 6 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 223 | Green, Table Style Medium 7 | 绿色, 表样式 中等 7 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 224 | Gray, Table Style Medium 8 | 灰色, 表样式 中等 8 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 225 | Blue, Table Style Medium 9 | 蓝色, 表样式 中等 9 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 226 | Orange, Table Style Medium 10 | 橙色, 表样式 中等 10 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 227 | Gray, Table Style Medium 11 | 灰色, 表样式 中等 11 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 228 | Gold, Table Style Medium 12 | 金色, 表样式 中等 12 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 229 | Blue, Table Style Medium 13 | 蓝色, 表样式 中等 13 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 230 | Green, Table Style Medium 14 | 绿色, 表样式 中等 14 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 231 | Light Gray, Table Style Medium 15 | 浅灰色, 表样式 中等 15 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 232 | Blue, Table Style Medium 16 | 蓝色, 表样式 中等 16 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 233 | Orange, Table Style Medium 17 | 橙色, 表样式 中等 17 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 234 | Gray, Table Style Medium 18 | 灰色, 表样式 中等 18 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 235 | Gold, Table Style Medium 19 | 金色, 表样式 中等 19 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 236 | Blue, Table Style Medium 20 | 蓝色, 表样式 中等 20 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 237 | Green, Table Style Medium 21 | 绿色, 表样式 中等 21 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 238 | Gray, Table Style Medium 22 | 灰色, 表样式 中等 22 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 239 | Light Blue, Table Style Medium 23 | 浅蓝色, 表样式 中等 23 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 240 | Light Orange, Table Style Medium 24 | 浅橙色, 表样式 中等 24 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 241 | Light Gray, Table Style Medium 25 | 浅灰色, 表样式 中等 25 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 242 | Light Yellow, Table Style Medium 26 | 浅黄, 表样式 中等 26 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 243 | Light Blue, Table Style Medium 27 | 浅蓝色, 表样式 中等 27 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 244 | Light Green, Table Style Medium 28 | 浅绿色, 表样式 中等 28 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 245 | Dark Gray, Table Style Dark 1 | 深灰色, 表样式 深色 1 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 246 | Dark Blue, Table Style Dark 2 | 深蓝色, 表样式 深色 2 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 247 | Brown, Table Style Dark 3 | 褐色, 表样式 深色 3 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 248 | Gray, Table Style Dark 4 | 灰色, 表样式 深色 4 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 249 | Dark Yellow, Table Style Dark 5 | 深黄, 表样式 深色 5 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 250 | Blue, Table Style Dark 6 | 蓝色, 表样式 深色 6 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 251 | Dark Green, Table Style Dark 7 | 深绿色, 表样式 深色 7 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 252 | Gray, Table Style Dark 8 | 灰色, 表样式 深色 8 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 253 | Orange, Table Style Dark 9 | 橙色, 表样式 深色 9 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 254 | Gold, Table Style Dark 10 | 金色, 表样式 深色 10 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 255 | Green, Table Style Dark 11 | 绿色, 表样式 深色 11 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Cell Styles ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 256 | Normal | 常规 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 257 | Bad | 差 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 258 | Good | 好 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 259 | Neutral | 适中 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 260 | Calculation | 计算 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 261 | Check Cell | 检查单元格 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 262 | Explanatory Text | 解释性文本 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 263 | Followed Hyperlink | Followed Hyperlink | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 264 | Hyperlink | Hyperlink | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 265 | Input | 输入 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 266 | Linked Cell | 链接单元格 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 267 | Note | 注释 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 268 | Output | 输出 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 269 | Warning Text | 警告文本 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 270 | Heading 1 | 标题 1 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 271 | Heading 2 | 标题 2 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 272 | Heading 3 | 标题 3 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 273 | Heading 4 | 标题 4 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 274 | Title | 标题 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 275 | Total | 汇总 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 276 | Light Blue, 20% - Accent1 | 浅蓝色, 20% - 着色 1 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 277 | Light Orange, 20% - Accent2 | 浅橙色, 20% - 着色 2 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 278 | Light Gray, 20% - Accent3 | 浅灰色, 20% - 着色 3 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 279 | Light Yellow, 20% - Accent4 | 浅黄, 20% - 着色 4 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 280 | Light Blue, 20% - Accent5 | 浅蓝色, 20% - 着色 5 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 281 | Light Green, 20% - Accent6 | 浅绿色, 20% - 着色 6 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 282 | Light Blue, 40% - Accent1 | 浅蓝色, 40% - 着色 1 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 283 | Light Orange, 40% - Accent2 | 浅橙色, 40% - 着色 2 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 284 | Light Gray, 40% - Accent3 | 浅灰色, 40% - 着色 3 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 285 | Light Yellow, 40% - Accent4 | 浅黄, 40% - 着色 4 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 286 | Light Blue, 40% - Accent5 | 浅蓝色, 40% - 着色 5 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 287 | Light Green, 40% - Accent6 | 浅绿色, 40% - 着色 6 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 288 | Light Blue, 60% - Accent1 | 浅蓝色, 60% - 着色 1 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 289 | Light Orange, 60% - Accent2 | 浅橙色, 60% - 着色 2 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 290 | Light Gray, 60% - Accent3 | 浅灰色, 60% - 着色 3 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 291 | Light Yellow, 60% - Accent4 | 浅黄, 60% - 着色 4 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 292 | Light Blue, 60% - Accent5 | 浅蓝色, 60% - 着色 5 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 293 | Light Green, 60% - Accent6 | 浅绿色, 60% - 着色 6 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 294 | Blue, Accent1 | 蓝色, 着色 1 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 295 | Orange, Accent2 | 橙色, 着色 2 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 296 | Gray, Accent3 | 灰色, 着色 3 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 297 | Gold, Accent4 | 金色, 着色 4 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 298 | Blue, Accent5 | 蓝色, 着色 5 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 299 | Green, Accent6 | 绿色, 着色 6 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 300 | Comma | 逗号 | option (radio) | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 301 | Comma [0] | 千位分隔[0] | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 302 | Currency | 货币[0] | option (radio) | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 303 | Currency [0] | 货币[0] | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 304 | Percent | 百分比 | option (radio) | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Insert ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 305 | Insert Copied Cells... | 插入复制的单元格 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 306 | Insert Rows Above | 在上方插入行 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 307 | Insert Columns to the Left | 在左侧插入列 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 308 | Insert Table Rows Above | 在上方插入表行 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 309 | Insert Table Columns to the Left | 在左侧插入表列 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 310 | Insert Cells & Shift Right | 插入单元格，原有单元格右移 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 311 | Insert Cells & Shift Down | 插入单元格，原有单元格下移 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 312 | Insert Sheet | 插入工作表 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Delete ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 313 | Delete Rows | 删除行 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 314 | Delete Columns | 删除列 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 315 | Delete Table Rows | 删除表格行 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 316 | Delete Table Columns | 删除表列 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 317 | Delete Cells & Shift Left | 删除单元格，右方单元格左移 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 318 | Delete Cells & Shift Up | 删除单元格，下方单元格上移 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 319 | Delete Sheet | 删除工作表 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Format ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 320 | Row Height... | 行高... | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 321 | Auto Fit Row Height | 自动调整行高 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 322 | Column Width... | 列宽... | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 323 | Auto Fit Column Width | 自动调整列宽 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 324 | Hide & Unhide | 隐藏和取消隐藏 | submenu ▸ | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 325 | Rename Sheet... | 重命名工作表... | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 326 | Reorder Sheet... | 重新排列工作表... | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 327 | Copy Sheet | 复制工作表 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 328 | Paste Sheet | 粘贴工作表 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 329 | Format Cells | 设置单元格格式 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Ribbon > Home > AutoSum ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 330 | Sum | 求和 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 331 | Average | 平均值 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 332 | Count Numbers | 计数 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 333 | Max | 最大值 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 334 | Min | 最小值 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 335 | Add | 加 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 336 | Minus | 减 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 337 | Multiply | 乘 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 338 | Divide | 除 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 339 | More Functions... | 其他函数... | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Clear ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 340 | Clear All | 全部清除 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 341 | Clear Formats | 清除格式 | menu item | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 342 | Clear Contents | 清除内容 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 343 | Clear Comments | 清除批注 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **LOCAL** | clears local comments |
| 344 | Clear Notes | 清除注释 | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 345 | Remove Hyperlinks | 删除超链接(含格式) | menu item | many/occasional | default-visible; a few uses per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Find & Select ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 346 | Find | 查找 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 347 | Replace | 替换 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 348 | Go to | 转至 | menu item | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Ribbon > Home > Add-ins ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 349 | clear | — | button | many/occasional | default-visible; a few uses per workbook | **REMOVED** | needs Microsoft's servers or other people: external data / store |
| 350 | XLSTAT Cloud Statistics and data analysis add-in. | — | menu item | many/occasional | default-visible; a few uses per workbook | **REMOVED** | needs Microsoft's servers or other people: Office Store add-ins (online) |
| 351 | Wikipedia Find and quote related information from Wikipedia. | — | menu item | many/occasional | default-visible; a few uses per workbook | **REMOVED** | needs Microsoft's servers or other people: external data / store |
| 352 | More Add-ins | 更多加载项 | menu item | many/occasional | default-visible; a few uses per workbook | **REMOVED** | needs Microsoft's servers or other people: Office Store add-ins (online) |
| 353 | Office Store add-in list (28 featured add-ins, each with Add + Terms & Conditions; search box) | — | list | many/occasional | default-visible; a few uses per workbook | **REMOVED** | needs Microsoft's servers or other people: Office Store add-ins (online) |

### Ribbon > Home > Format ▾ > Hide & Unhide ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 354 | Hide Rows | — | menu item | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 355 | Hide Columns | — | menu item | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 356 | Hide Sheet | — | menu item | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 357 | Unhide Rows | — | menu item | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 358 | Unhide Columns | — | menu item | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 359 | Unhide Sheet | — | menu item | many/occasional | inside a Home dropdown; chosen once per workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Conditional Formatting ▾ > Highlight Cell Rules ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 360 | Greater Than... | — | menu item | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 361 | Less Than... | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 362 | Between... | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 363 | Equal To... | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 364 | Text that Contains... | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 365 | A Date Occurring... | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 366 | Duplicate Values... | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Conditional Formatting ▾ > Top/Bottom Rules ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 367 | Top 10 Items... | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 368 | Top 10%... | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 369 | Bottom 10 Items... | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 370 | Bottom 10%... | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 371 | Above Average | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 372 | Below Average | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Conditional Formatting ▾ > Data Bars ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 373 | Blue Data Bar | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 374 | Green Data Bar | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 375 | Red Data Bar | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 376 | Orange Data Bar | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 377 | Light Blue Data Bar | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 378 | Purple Data Bar | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Conditional Formatting ▾ > Color Scales ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 379 | Green - Yellow - Red Color Scale | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 380 | Red - Yellow - Green Color Scale | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 381 | Green - White - Red Color Scale | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 382 | Red - White - Green Color Scale | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 383 | Blue - White - Red Color Scale | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 384 | Red - White - Blue Color Scale | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 385 | White - Red Color Scale | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 386 | Red - White Color Scale | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 387 | Green - White Color Scale | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 388 | White - Green Color Scale | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 389 | Green - Yellow Color Scale | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 390 | Yellow - Green Color Scale | — | option (radio) | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Conditional Formatting ▾ > Icon Sets ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 391 | 3 Arrows (Colored) | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 392 | 3 Arrows (Gray) | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 393 | 3 Triangles | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 394 | 4 Arrows (Gray) | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 395 | 4 Arrows (Colored) | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 396 | 5 Arrows (Gray) | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 397 | 5 Arrows (Colored) | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 398 | 3 Traffic Lights (Unrimmed) | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 399 | 3 Traffic Lights (Rimmed) | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 400 | 3 Signs | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 401 | 4 Traffic Lights | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 402 | Red To Black | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 403 | 3 Symbols (Circled) | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 404 | 3 Symbols (Uncircled) | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 405 | 3 Flags (Colored) | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 406 | 3 Stars | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 407 | 4 Ratings | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 408 | 5 Quarters | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 409 | 5 Ratings | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 410 | 5 Boxes | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Conditional Formatting ▾ > Clear Rules ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 411 | Clear Rules from Selected Cells | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 412 | Clear Rules from Entire Sheet | — | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Conditional Formatting ▾ > New Rule pane

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 413 | Go to Manage Rules | — | button | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 414 | Apply to: B2:B5 | — | text box | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 415 | You can select cells directly on the grid | — | button | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 416 | Highlight cells with | — | tab | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 417 | Highlight Top or Bottom values | — | tab | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 418 | Data Bars | 数据条 | tab | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 419 | Color Scales | 色阶 | tab | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 420 | Icon Sets | 图标集 | tab | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 421 | Format cells where a formula is true | — | tab | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 422 | Highlight cells with: Criteria | — | combobox | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 423 | If selected and this rule is true, any conditional formatting rules below it in | — | checkbox | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 424 | Aa | — | button | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 425 | Custom Format | — | button | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 426 | Learn More | — | button | few/occasional | inside a Home dropdown; chosen once per workbook | **REMOVED** | Microsoft online help |
| 427 | Done | 完成 | button | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 428 | Cancel | 取消 | button | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Conditional Formatting ▾ > Manage Rules pane

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 429 | Manage Rules in: selection | — | combobox | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 430 | Rules format certain cells with colors, bars, and icons, allowing you to see pat | — | button | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 431 | New Rule | 新建规则 | button | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Conditional Formatting ▾ > Greater Than dialog

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 432 | Go to Manage Rules | — | button | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 433 | Apply to: B2:B5 | — | text box | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 434 | You can select cells directly on the grid | — | button | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 435 | Highlight cells with | — | tab | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 436 | Highlight Top or Bottom values | — | tab | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 437 | Data Bars | 数据条 | tab | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 438 | Color Scales | 色阶 | tab | many/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 439 | Icon Sets | 图标集 | tab | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 440 | Format cells where a formula is true | — | tab | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 441 | Highlight cells with: Criteria | — | combobox | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 442 | Highlight cells with: Operator | — | combobox | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 443 | If selected and this rule is true, any conditional formatting rules below it in | — | checkbox | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 444 | Aa | — | button | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 445 | Custom Format | — | button | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 446 | Learn More | — | button | few/occasional | inside a Home dropdown; chosen once per workbook | **REMOVED** | Microsoft online help |
| 447 | Done | 完成 | button | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 448 | Cancel | 取消 | button | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Borders ▾ > Border Color ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 449 | Automatic | 自动 | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 450 | More Colors... | 更多颜色... | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 451 | Eyedropper | 取色器 | menu item | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 452 | colour swatch grid (70 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Home > Borders ▾ > Border Style ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 453 | Solid Line | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 454 | Dashed Line | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 455 | Dotted Line | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 456 | Medium Line | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 457 | Thick Line | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 458 | Double Line | — | option (radio) | few/occasional | inside a Home dropdown; chosen once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > Tables

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 459 | PivotTable | 数据透视表 | split button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 460 | Table | 表格 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 461 | Forms | — | dropdown | few/occasional | needs a tab switch | **REMOVED** | Microsoft Forms service |

### Ribbon > Insert > Illustrations

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 462 | Pictures | 图片 | dropdown | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 463 | Shapes | 形状 | dropdown | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > Controls

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 464 | Checkbox | 复选框 | button | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > Charts

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 465 | Recommended Charts | 建议的图表 | button | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 466 | Column | 柱形图 | dropdown | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 467 | Line | 折线图 | dropdown | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 468 | Scatter | 散点图 | dropdown | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 469 | Pie | 饼图 | dropdown | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 470 | Bar | 条形图 | dropdown | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 471 | Statistical | 统计图 | dropdown | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 472 | Combo | 组合图 | dropdown | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 473 | Other Charts | 其他图表 | dropdown | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > Filters

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 474 | Slicer | 切片器 | button | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > Links

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 475 | Link | 链接 | button | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > Comments

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 476 | New Comment | 新建批注 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **LOCAL** | comment kept with the workbook (saved to .xlsx as a note) |

### Ribbon > Insert > Text

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 477 | Text Box | 文本框 | button | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > PivotTable ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 478 | From Table/Range | 从表格/区域 | menu item | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 479 | From Power BI | 来自 Power BI | menu item | few/occasional | needs a tab switch | **REMOVED** | Power BI service |

### Ribbon > Insert > Forms ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 480 | New Form | 新表单 | menu item | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: Microsoft Forms (online service) |
| 481 | Preview Form | 预览表单 | menu item | few/occasional | needs a tab switch; disabled in the test workbook | **REMOVED** | needs Microsoft's servers or other people: Microsoft Forms (online service) |
| 482 | Edit Form | 编辑表单 | menu item | few/occasional | needs a tab switch; disabled in the test workbook | **REMOVED** | needs Microsoft's servers or other people: Microsoft Forms (online service) |
| 483 | Send Form | 发送表单 | menu item | few/occasional | needs a tab switch; disabled in the test workbook | **REMOVED** | needs Microsoft's servers or other people: Microsoft Forms (online service) |

### Ribbon > Insert > Pictures ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 484 | Place in Cell | 放置在单元格中 | submenu ▸ | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 485 | Place over Cells | 放置在单元格上 | submenu ▸ | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > Shapes ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 486 | Text Box | 文本框 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 487 | Rectangle | 矩形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 488 | Rounded Rectangle | 圆角矩形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 489 | Oval | 椭圆 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 490 | Rounded Rectangular Callout | 圆角矩形标注 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 491 | Star | 星星 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 492 | Isosceles Triangle | 等腰三角形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 493 | Can | 圆柱形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 494 | Cube | 立方体 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 495 | Line | 直线 | option (radio) | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 496 | Arrow | 箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 497 | Double Arrow | 双箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 498 | Right Arrow | 向右键 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 499 | Down Arrow | 向下键 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 500 | Left Arrow | 向左键 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 501 | Up Arrow | 向上箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 502 | Up-Down Arrow | 上下箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 503 | Left-Right Arrow | 左右箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 504 | Elbow Connector | 肘形连接符 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 505 | Elbow Arrow Connector | 肘形箭头连接符 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 506 | Elbow Double-Arrow Connector | 肘形双箭头连接符 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 507 | Curved Connector | 曲线连接符 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 508 | Curved Arrow Connector | 曲线箭头连接符 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 509 | Curved Double-Arrow Connector | 曲线双箭头连接符 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 510 | Snip Single Corner Rectangle | 剪去单角的矩形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 511 | Snip Same Side Corner Rectangle | 剪去同侧角的矩形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 512 | Snip Diagonal Corner Rectangle | 剪去对角的矩形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 513 | Snip and Round Single Corner Rectangle | 单圆角矩形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 514 | Round Single Corner Rectangle | 单圆角矩形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 515 | Round Same Side Corner Rectangle | 同侧圆角矩形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 516 | Round Diagonal Corner Rectangle | 对角圆角矩形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 517 | Right Triangle | 直角三角形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 518 | Parallelogram | 平行四边形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 519 | Trapezoid | 梯形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 520 | Diamond | 菱形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 521 | Pentagon | 五边形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 522 | Hexagon | 六边形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 523 | Heptagon | 七边形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 524 | Octagon | 八边形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 525 | Decagon | 十边形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 526 | Dodecagon | 十二边形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 527 | Pie | 饼图 | option (radio) | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 528 | Chord | 弦形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 529 | Teardrop | 泪滴形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 530 | Frame | 框架 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 531 | Half Frame | 半闭框 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 532 | L-Shape | L 形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 533 | Diagonal Stripe | 斜纹 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 534 | Cross | 交点 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 535 | Plaque | 徽章 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 536 | Bevel | 凹凸效果 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 537 | Donut | 环形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 538 | "No" Symbol | 禁止符 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 539 | Block Arc | 空心弧 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 540 | Folded Corner | 折角形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 541 | Smiley Face | 笑脸 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 542 | Heart | 心形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 543 | Lightning Bolt | 闪电球 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 544 | Sun | 旭日形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 545 | Moon | 月亮 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 546 | Cloud | 云 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 547 | Arc | 弧形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 548 | Double Bracket | 双括号 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 549 | Double Brace | 双大括号 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 550 | Left Bracket | 左中括号 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 551 | Right Bracket | 右中括号 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 552 | Left Brace | 左括号 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 553 | Right Brace | 右括号 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 554 | Quad Arrow | 十字箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 555 | Left-Right-Up Arrow | 丁字箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 556 | Bent Arrow | 弯曲箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 557 | U-Turn Arrow | 手杖形箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 558 | Left-Up Arrow | 直角双向箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 559 | Bent-Up Arrow | 直角上箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 560 | Curved Right Arrow | 左弧形箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 561 | Curved Left Arrow | 右弧形箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 562 | Curved Up Arrow | 下弧形箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 563 | Curved Down Arrow | 上弧形箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 564 | Striped Right Arrow | 虚尾箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 565 | Notched Right Arrow | 燕尾形箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 566 | Chevron | V 形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 567 | Right Arrow Callout | 右箭头标注 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 568 | Down Arrow Callout | 下箭头标注 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 569 | Left Arrow Callout | 左箭头标注 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 570 | Up Arrow Callout | 上箭头标注 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 571 | Left-Right Arrow Callout | 左右箭头标注 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 572 | Quad Arrow Callout | 十字箭头标注 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 573 | Circular Arrow | 环形箭头 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 574 | Plus | 加号 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 575 | Minus | 减 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 576 | Multiply | 乘 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 577 | Division | 除 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 578 | Equal | 等于 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 579 | Not Equal | 不等于 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 580 | Flowchart: Process | 流程图: 过程 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 581 | Flowchart: Alternate Process | 流程图: 可选过程 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 582 | Flowchart: Decision | 流程图: 决策 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 583 | Flowchart: Data | 流程图: 数据 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 584 | Flowchart: Predefined Process | 流程图: 预定义过程 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 585 | Flowchart: Internal Storage | 流程图: 内部贮存 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 586 | Flowchart: Document | 流程图: 文档 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 587 | Flowchart: Multidocument | 流程图: 多文档 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 588 | Flowchart: Terminator | 流程图: 终止 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 589 | Flowchart: Preparation | 流程图: 准备 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 590 | Flowchart: Manual Input | 流程图: 手动输入 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 591 | Flowchart: Manual Operation | 流程图: 手动操作 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 592 | Flowchart: Connector | 流程图: 接点 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 593 | Flowchart: Off-page Connector | 流程图: 离页连接符 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 594 | Flowchart: Card | 流程图: 卡片 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 595 | Flowchart: Punched Tape | 流程图: 资料带 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 596 | Flowchart: Summing Junction | 流程图: 汇总连接 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 597 | Flowchart: Or | 流程图: 或者 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 598 | Flowchart: Collate | 流程图: 整理 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 599 | Flowchart: Sort | 流程图: 排序 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 600 | Flowchart: Extract | 流程图: 摘录 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 601 | Flowchart: Merge | 流程图: 合并 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 602 | Flowchart: Stored Data | 流程图: 存储数据 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 603 | Flowchart: Delay | 流程图: 延期 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 604 | Flowchart: Sequential Access Storage | 流程图: 顺序访问存储器 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 605 | Flowchart: Magnetic Disk | 流程图: 磁盘 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 606 | Flowchart: Direct Access Storage | 流程图: 直接访问存储器 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 607 | Flowchart: Display | 流程图: 显示 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 608 | Explosion 1 | 爆炸形 1 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 609 | Explosion 2 | 爆炸形 2 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 610 | 4 Point Star | 四角星 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 611 | 6 Point Star | 六角星 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 612 | 7 Point Star | 七角星 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 613 | 8 Point Star | 八角星 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 614 | 10 Point Star | 十角星 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 615 | 12 Point Star | 十二角星 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 616 | 16 Point Star | 十六角星 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 617 | 24 Point Star | 二十四角星 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 618 | 32 Point Star | 三十二角星 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 619 | Up Ribbon | 上凸带形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 620 | Down Ribbon | 前凸带形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 621 | Curved Up Ribbon | 上凸弯带形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 622 | Curved Down Ribbon | 前凸弯带形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 623 | Vertical Scroll | 竖卷形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 624 | Horizontal Scroll | 横卷形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 625 | Wave | 波浪线 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 626 | Double Wave | 双波形 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 627 | Rectangular Callout | 矩形标注 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 628 | Oval Callout | 椭圆形标注 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 629 | Cloud Callout | 云朵形标注 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 630 | Line Callout 1 (No Border) | 线形标注 1(无边框) | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 631 | Line Callout 2 (No Border) | 线形标注 2 (无边框) | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 632 | Line Callout 3 (No Border) | 线形标注 3(无边框) | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 633 | Line Callout 1 (Accent Bar) | 线形标注 1(带强调线) | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 634 | Line Callout 2 (Accent Bar) | 线形标注 2(带强调线) | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 635 | Line Callout 3 (Accent Bar) | 线形标注 3(带强调线) | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 636 | Line Callout 1 | 线形标注 1 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 637 | Line Callout 2 | 线形标注 2 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 638 | Line Callout 3 | 线形标注 3 | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 639 | Line Callout 1 (Border and Accent Bar) | 线形标注 1(带边框和强调线) | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 640 | Line Callout 2 (Border and Accent Bar) | 线形标注 2(带边框和强调线) | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 641 | Line Callout 3 (Border and Accent Bar) | 线形标注 3(带边框和强调线) | option (radio) | few/occasional | shape gallery item; shapes rare in spreadsheets | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > Column ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 642 | Clustered Column Compare values across categories by using vertical rectangles. | 簇状柱形图 使用垂直矩形跨类别跨类别比较数值大小。 如果类别的顺序不重要或不用于显示项目计数(如直方图)，请使用该图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 643 | Stacked Column Compare the contribution of each value to a total across categori | 堆积柱形图 使用垂直矩形跨类别比较每个数值占总数值的大小。 使用该图可跨一个类别的各个系列强调总数值。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 644 | 100% Stacked Column Compare the percentage that each value contributes to a tota | 百分比堆积柱形图 使用垂直矩形比较相交于类别轴上的每个数值占总数值的百分比。 使用该图可强调每个数据系列的比例。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > Line ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 645 | Line Display trend over time (dates, years) or ordered categories. Useful when t | 折线图 显示随时间(日期、年)或有序类别变化的趋势线。 如果有许多数据点，并且顺序很重要，则可使用该图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 646 | Stacked Line Display the trend of the contribution of each value over time or or | 堆积折线图 显示每个数值所占大小随时间或有序类别变化的趋势线。 可以考虑改用堆积面积图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 647 | 100% Stacked Line Display the trend of the percentage each value contributes ove | 百分比堆积折线图 显示每个数值所占百分比随时间或有序类别变化的趋势线。 可以考虑改用百分比堆积面积图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 648 | Line with Markers Display trend over time (dates, years) or ordered categories. | 带数据标记的折线图 显示随时间(日期、年)或有序类别变化的趋势线。 如果有许多数据点，则可使用该图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 649 | Stacked Line with Markers Display the trend of the contribution of each value ov | 带数据标记的堆积折线图 显示每个数值所占大小随时间或有序类别变化的趋势线。 可以考虑改用堆积面积图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 650 | 100% Stacked Line with Markers Display the trend of the percentage each value co | 带数据标记的百分比堆积折线图 显示每个数值所占百分比随时间或有序类别变化的趋势线。 可以考虑改用百分比堆积面积图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > Scatter ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 651 | Scatter with only Markers Compare pairs of values. Use it when the values are no | 仅带数据标记的散点图 比较成对的数值。 如果数值不以 X 轴为顺序，或者表示独立的度量，则可使用该图。 | option (radio) | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 652 | Scatter with Smooth Lines and Markers Compare pairs of values. Use it when there | 带平滑线和数据标记的散点图 比较成对的数值。 如果有多个以 X 轴为顺序的数据点，并且这些数据表示函数，则可使用该图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 653 | Scatter with Smooth Lines Compare pairs of values. Use it when there are many da | 带平滑线的散点图 比较成对的数值。 如果有许多以 X 轴为顺序的数据点，并且这些数据表示函数，则可使用该图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 654 | Scatter with Straight Lines and Markers Compare pairs of values. Use it when the | 带直线和数据标记的散点图 比较成对的数值。 如果有多个以 X 轴为顺序的数据点，并且这些数据表示独立的数值，则可使用该图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 655 | Scatter with Straight Lines Compare pairs of values. Use it when there are many | 带直线的散点图 比较成对的数值。 如果有许多以 X 轴为顺序的数据点，并且这些数据表示独立的样本，则可使用该图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 656 | Bubble Compare three sets of values or pairs of data and show relationships betw | 气泡 比较三组值或数据对，并显示值集之间的关系。 当您有第三个值可以用来确定气泡的相对大小时使用。 | option (radio) | few/occasional | needs a tab switch | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |

### Ribbon > Insert > Pie ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 657 | Pie Display the contribution of each value to a total. Use it when the values ca | 饼图 显示每个值占总值的比例。 各个值可以相加，或仅有一个数据系列且所有值均为正值时，可使用饼图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 658 | Doughnut Display the contribution of each value to a total like a pie chart, but | 圆环图 类似于饼图，可显示每个数值占总数值的大小，但可包含多个系列。 | option (radio) | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > Bar ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 659 | Clustered Bar Compare values across categories using horizontal rectangles.Use i | 簇状条形图 使用水平矩形比较各类别的值。如果图表上的值表示持续时间，或者类别文本很长，请使用这种图表。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 660 | Stacked Bar Compare the contribution of each value to a total across categories | 堆积条形图 使用水平矩形比较相交于类别轴上的每个数值占总数值的大小。 如果图表上的数值表示持续时间，或者类别文本很长，则可使用该图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 661 | 100% Stacked Bar Compare the percentage each value contributes to a total across | 百分比堆积条形图 使用水平矩形比较相交于类别轴上的每个数值占总数值的百分比。 如果图表上的数值表示持续时间，或者类别文本很长时，则可使用该图。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Insert > Statistical ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 662 | Histogram Show the distribution of the data grouped into bins. | 直方图 显示分组到区间中的数据的分布。 | option (radio) | few/occasional | needs a tab switch | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 663 | Pareto Show the relative proportion of each factor to the total. Show the most s | 排列图 显示每个因素相对于总数的比例。 显示数据中最重要的因素。 | option (radio) | few/occasional | needs a tab switch | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 664 | Box and Whisker Display variation within a set of data. | 箱形图 显示一组数据中的变体。 | option (radio) | few/occasional | needs a tab switch | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |

### Ribbon > Insert > Combo ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 665 | Column Clustered - Line Highlight different types of information. Use it when yo | 列聚集 - 行 突出显示不同类型的信息。 如果有混合类型的数据，请使用它。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 666 | Column Clustered - Line on Secondary Axis Highlight different types of informati | 聚集列 - 次坐标轴 上的线突出显示不同类型的信息。 当具有混合类型的数据以及图表中的值范围差异很大时，请使用它。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 667 | Stacked Area - Column Clustered Highlight different types of information Use it | 受约束的区域 - 列聚集 突出显示不同类型的信息 当你具有混合类型的数据并且图表中的值范围差异很大时，请使用它。 | option (radio) | many/occasional | needs a tab switch; once per workbook | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |

### Ribbon > Insert > Other Charts ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 668 | Area Display the trend of values over time or categories. | 面积图 显示各种数值随时间或类别变化的趋势线。 | option (radio) | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 669 | Stacked Area Display the trend of the contribution of each value over time or ca | 堆积面积图 显示每个数值所占大小随时间或类别变化的趋势线。 使用该图可强调某个类别相交于系列轴上的数值的趋势线。 | option (radio) | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 670 | 100% Stacked Area Display the trend of the percentage each value contributes ove | 百分比堆积面积图 显示每个数值所占百分比随时间或有序类别变化的趋势线。 使用该图可强调每个系列的比例趋势线。 | option (radio) | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 671 | Treemap Compare values across hierarchy levels. Show proportions within hierarch | 树状图 比较不同层次结构级别的值。 将层次结构级别内的比例显示为环。 | option (radio) | few/occasional | needs a tab switch | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 672 | Sunburst Compare values across hierarchy levels. Show proportions within hierarc | 旭日图 比较不同层次结构级别的值。 将层次结构级别内的比例显示为环。 | option (radio) | few/occasional | needs a tab switch | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 673 | Waterfall Show cumulative effect of a series of positive and negative values. | 瀑布图 显示一系列正值和负值的累积效果。 | option (radio) | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 674 | Radar Display values relative to a center point. Use it when the categories are | 雷达图 显示相对于中心点的数值。 如果不能直接比较类别，则可使用该图。 | option (radio) | few/occasional | needs a tab switch | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 675 | Radar with Markers Display values relative to a center point. Use it when the ca | 带数据标记的雷达图 显示相对于中心点的数值。 如果不能直接比较类别，则可使用该图。 | option (radio) | few/occasional | needs a tab switch | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 676 | Filled Radar Display values relative to a center point. Use it when the categori | 填充雷达图 显示相对于中心点的数值。 如果不能直接比较类别，则可使用该图。 | option (radio) | few/occasional | needs a tab switch | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 677 | Funnel Show progressively smaller stages in a process. | 漏斗图 显示进程中逐渐变小的阶段。 | option (radio) | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Share > Share

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 678 | Share | 共享 | button | many/occasional | needs a tab switch; rarely used in a typical workbook | **LOCAL** | Share tab = save/copy on this computer |
| 679 | Copy Link | 复制链接 | button | many/occasional | needs a tab switch; rarely used in a typical workbook | **LOCAL** | Share tab = save/copy on this computer |
| 680 | Link to this Sheet | 链接到此工作表 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **LOCAL** | Share tab = save/copy on this computer |

### Ribbon > Page Layout > Page Setup

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 681 | Page Setup | 页面设置 | button | many/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 682 | Print Area | 打印区域 | dropdown | many/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 683 | Breaks | 分隔符 | dropdown | few/occasional | needs a tab switch; rarely used in a typical workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Page Layout > Sheet Options

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 684 | Sheet Right-to-Left | 工作表从右到左 | toggle | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Page Layout > Print Area ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 685 | Set Print Area | 设置打印区域 | menu item | many/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 686 | Clear Print Area | 取消打印区域 | menu item | many/occasional | needs a tab switch; rarely used in a typical workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 687 | Add to Print Area | 添加到打印区域 | menu item | many/occasional | needs a tab switch; rarely used in a typical workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > Function Library

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 688 | Insert Function | 插入函数 | button | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 689 | AutoSum | 自动求和 | split button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 690 | Financial | 财务 | dropdown | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 691 | Logical | 逻辑 | dropdown | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 692 | Text | 文本 | dropdown | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 693 | Date & Time | 日期和时间 | dropdown | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 694 | Lookup & Reference | 查找与引用 | dropdown | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 695 | Math & Trig | 数学和三角函数 | dropdown | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 696 | More Functions | 更多功能 | dropdown | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > Name Manager

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 697 | Name Manager | 名称管理器 | button | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > Formula Auditing

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 698 | Show Formulas | 显示公式 | toggle | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > Calculation

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 699 | Calculation Options | 计算选项 | dropdown | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 700 | Calculate Workbook | 计算工作簿 | button | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 701 | Calculate Sheet | 计算工作表 | button | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > AutoSum ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 702 | Sum | 求和 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 703 | Average | 平均值 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 704 | Count Numbers | 计数 | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 705 | Max | 最大值 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 706 | Min | 最小值 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 707 | Add | 加 | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 708 | Minus | 减 | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 709 | Multiply | 乘 | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 710 | Divide | 除 | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 711 | More Functions... | 其他函数... | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > Financial ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 712 | ACCRINTACCRINT (issue, first_interest, settlement, rate, par, frequency, [basis] | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 713 | ACCRINTMACCRINTM (issue, settlement, rate, par, [basis]) Returns the accrued int | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 714 | AMORLINCAMORLINC (cost, date_purchased, first_period, salvage, period, rate, [ba | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 715 | COUPDAYBSCOUPDAYBS (settlement, maturity, frequency, [basis]) Returns the number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 716 | COUPDAYSCOUPDAYS (settlement, maturity, frequency, [basis]) Returns the number o | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 717 | COUPDAYSNCCOUPDAYSNC (settlement, maturity, frequency, [basis]) Returns the numb | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 718 | COUPNCDCOUPNCD (settlement, maturity, frequency, [basis]) Returns the next coupo | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 719 | COUPNUMCOUPNUM (settlement, maturity, frequency, [basis]) Returns the number of | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 720 | COUPPCDCOUPPCD (settlement, maturity, frequency, [basis]) Returns the previous c | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 721 | CUMIPMTCUMIPMT (rate, nper, pv, start_period, end_period, type) Returns the cumu | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 722 | CUMPRINCCUMPRINC (rate, nper, pv, start_period, end_period, type) Returns the cu | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 723 | DBDB (cost, salvage, life, period, [month]) Returns the depreciation of an asset | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 724 | DDBDDB (cost, salvage, life, period, [factor]) Returns the depreciation of an as | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 725 | DISCDISC (settlement, maturity, pr, redemption, [basis]) Returns the discount ra | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 726 | DOLLARDEDOLLARDE (fractional_dollar, fraction) Converts a dollar price, expresse | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 727 | DOLLARFRDOLLARFR (decimal_dollar, fraction) Converts a dollar price, expressed a | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 728 | DURATIONDURATION (settlement, maturity, coupon, yld, frequency, [basis]) Returns | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 729 | EFFECTEFFECT (nominal_rate, npery) Returns the effective annual interest rate | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 730 | FVFV (rate, nper, pmt, [pv], [type]) Returns the future value of an investment b | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 731 | FVSCHEDULEFVSCHEDULE (principal, schedule) Returns the future value of an initia | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 732 | INTRATEINTRATE (settlement, maturity, investment, redemption, [basis]) Returns t | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 733 | IPMTIPMT (rate, per, nper, pv, [fv], [type]) Returns the interest payment for a | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 734 | IRRIRR (values, [guess]) Returns the internal rate of return for a series of cas | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 735 | ISPMTISPMT (rate, per, nper, pv) Returns the interest paid during a specific per | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 736 | MDURATIONMDURATION (settlement, maturity, coupon, yld, frequency, [basis]) Retur | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 737 | MIRRMIRR (values, finance_rate, reinvest_rate) Returns the internal rate of retu | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 738 | NOMINALNOMINAL (effect_rate, npery) Returns the annual nominal interest rate | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 739 | NPERNPER (rate, pmt, pv, [fv], [type]) Returns the number of periods for an inve | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 740 | NPVNPV (rate, value1, [value2], ...) Returns the net present value of an investm | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 741 | ODDFPRICEODDFPRICE (settlement, maturity, issue, first_coupon, rate, yld, redemp | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 742 | ODDFYIELDODDFYIELD (settlement, maturity, issue, first_coupon, rate, pr, redempt | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 743 | ODDLPRICEODDLPRICE (settlement, maturity, last_interest, rate, yld, redemption, | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 744 | ODDLYIELDODDLYIELD (settlement, maturity, last_interest, rate, pr, redemption, f | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 745 | PDURATIONPDURATION (rate, pv, fv) Returns the number of periods required by an i | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 746 | PMTPMT (rate, nper, pv, [fv], [type]) Calculates the payment for a loan based on | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 747 | PPMTPPMT (rate, per, nper, pv, [fv], [type]) Returns the payment on the principa | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 748 | PRICEPRICE (settlement, maturity, rate, yld, redemption, frequency, [basis]) Ret | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 749 | PRICEDISCPRICEDISC (settlement, maturity, discount, redemption, [basis]) Returns | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 750 | PRICEMATPRICEMAT (settlement, maturity, issue, rate, yld, [basis]) Returns the p | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 751 | PVPV (rate, nper, pmt, [fv], [type]) Returns the present value of an investment: | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 752 | RATERATE (nper, pmt, pv, [fv], [type], [guess]) Returns the interest rate per pe | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 753 | RECEIVEDRECEIVED (settlement, maturity, investment, discount, [basis]) Returns t | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 754 | RRIRRI (nper, pv, fv) Returns an equivalent interest rate for the growth of an i | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 755 | SLNSLN (cost, salvage, life) Returns the straight-line depreciation of an asset | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 756 | STOCKHISTORYSTOCKHISTORY (stock, start_date, [end_date], [interval], [headers], | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 757 | SYDSYD (cost, salvage, life, per) Returns the sum-of-years' digits depreciation | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 758 | TBILLEQTBILLEQ (settlement, maturity, discount) Returns the bond-equivalent yiel | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 759 | TBILLPRICETBILLPRICE (settlement, maturity, discount) Returns the price per $100 | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 760 | TBILLYIELDTBILLYIELD (settlement, maturity, pr) Returns the yield for a treasury | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 761 | VDBVDB (cost, salvage, life, start_period, end_period, [factor], [no_switch]) Re | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 762 | XIRRXIRR (values, dates, [guess]) Returns the internal rate of return for a sche | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 763 | XNPVXNPV (rate, values, dates) Returns the net present value for a schedule of c | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 764 | YIELDYIELD (settlement, maturity, rate, pr, redemption, frequency, [basis]) Retu | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 765 | YIELDDISCYIELDDISC (settlement, maturity, pr, redemption, [basis]) Returns the a | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 766 | YIELDMATYIELDMAT (settlement, maturity, issue, rate, pr, [basis]) Returns the an | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 767 | Insert Function... | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > Logical ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 768 | ANDAND (logical1, [logical2], ...) Checks whether all arguments are TRUE, and re | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 769 | BYCOLBYCOL (array, [function]) Applies a LAMBDA function to each column and retu | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 770 | BYROWBYROW (array, [function]) Applies a LAMBDA function to each row and returns | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 771 | FALSEFALSE () Returns the logical value FALSE | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 772 | IFIF (logical_test, [value_if_true], [value_if_false]) Checks whether a conditio | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 773 | IFERRORIFERROR (value, value_if_error) Returns value_if_error if expression is a | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 774 | IFNAIFNA (value, value_if_na) Returns the value you specify if the expression re | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 775 | IFSIFS (logical_test, value_if_true, ...) Checks whether one or more conditions | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 776 | LAMBDALAMBDA (parameter_or_calculation, ...) Creates a function value, which can | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 777 | LETLET (name1, name_value1, calculation_or_name2, [name_value2], ...) Assigns ca | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 778 | MAKEARRAYMAKEARRAY (rows, columns, function) Returns a calculated array of a spe | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 779 | MAPMAP (array, lambda_or_array2, ...) Returns an array formed by 'mapping' each | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 780 | NOTNOT (logical) Changes FALSE to TRUE, or TRUE to FALSE | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 781 | OROR (logical1, [logical2], ...) Checks whether any of the arguments are TRUE, a | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 782 | REDUCEREDUCE (initial_value, array, function) Reduces an array to an accumulated | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 783 | SCANSCAN (initial_value, array, function) Scans an array by applying a LAMBDA fu | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 784 | SWITCHSWITCH (expression, value1, result1, [default_or_value2], [result2], ...) | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 785 | TRUETRUE () Returns the logical value TRUE | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 786 | XORXOR (logical1, [logical2], ...) Returns a logical 'Exclusive Or' of all argum | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 787 | Insert Function... | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > Text ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 788 | ARRAYTOTEXTARRAYTOTEXT (array, [format]) Returns a text representation of an arr | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 789 | BAHTTEXTBAHTTEXT (number) Converts a number to text (baht) | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 790 | CHARCHAR (number) Returns the character specified by the code number from the ch | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 791 | CLEANCLEAN (text) Removes all nonprintable characters from text | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 792 | CODECODE (text) Returns a numeric code for the first character in a text string, | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 793 | CONCATCONCAT (text1, ...) Concatenates a list or range of text strings | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 794 | DETECTLANGUAGEDETECTLANGUAGE (text) Detects the language of a text string using | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 795 | DOLLARDOLLAR (number, [decimals]) Converts a number to text, using currency form | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 796 | EXACTEXACT (text1, text2) Checks whether two text strings are exactly the same, | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 797 | FINDFIND (find_text, within_text, [start_num]) Returns the starting position of | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 798 | FIXEDFIXED (number, [decimals], [no_commas]) Rounds a number to the specified nu | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 799 | LEFTLEFT (text, [num_chars]) Returns the specified number of characters from the | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 800 | LENLEN (text) Returns the number of characters in a text string | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 801 | LOWERLOWER (text) Converts all letters in a text string to lowercase | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 802 | MIDMID (text, start_num, num_chars) Returns the characters from the middle of a | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 803 | NUMBERVALUENUMBERVALUE (text, [decimal_separator], [group_separator]) Converts t | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 804 | PROPERPROPER (text) Converts a text string to proper case; the first letter in e | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 805 | REGEXEXTRACTREGEXEXTRACT (text, pattern, [return_mode], [case_sensitivity]) Extr | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 806 | REGEXREPLACEREGEXREPLACE (text, pattern, replacement, [occurrence], [case_sensit | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 807 | REGEXTESTREGEXTEST (text, pattern, [case_sensitivity]) Checks whether the input | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 808 | REPLACEREPLACE (old_text, start_num, num_chars, new_text) Replaces part of a tex | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 809 | REPTREPT (text, number_times) Repeats text a given number of times. Use REPT to | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 810 | RIGHTRIGHT (text, [num_chars]) Returns the specified number of characters from t | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 811 | SEARCHSEARCH (find_text, within_text, [start_num]) Returns the number of the cha | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 812 | SUBSTITUTESUBSTITUTE (text, old_text, new_text, [instance_num]) Replaces existin | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 813 | TT (value) Checks whether a value is text, and returns the text if it is, or ret | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 814 | TEXTTEXT (value, format_text) Converts a value to text in a specific number form | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 815 | TEXTAFTERTEXTAFTER (text, delimiter, [instance_num], [match_mode], [match_end], | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 816 | TEXTBEFORETEXTBEFORE (text, delimiter, [instance_num], [match_mode], [match_end] | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 817 | TEXTJOINTEXTJOIN (delimiter, ignore_empty, text1, ...) Concatenates a list or ra | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 818 | TEXTSPLITTEXTSPLIT (text, col_delimiter, [row_delimiter], [ignore_empty], [match | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 819 | TRANSLATETRANSLATE (text, [source_language], [target_language]) Translates a tex | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 820 | TRIMTRIM (text) Removes all spaces from a text string except for single spaces b | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 821 | UNICHARUNICHAR (number) Returns the Unicode character referenced by the given nu | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 822 | UNICODEUNICODE (text) Returns the number (code point) corresponding to the first | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 823 | UPPERUPPER (text) Converts a text string to all uppercase letters | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 824 | VALUEVALUE (text) Converts a text string that represents a number to a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 825 | VALUETOTEXTVALUETOTEXT (value, [format]) Returns a text representation of a valu | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 826 | Insert Function... | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > Date & Time ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 827 | DATEDATE (year, month, day) Returns the number that represents the date in Micro | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 828 | DATEVALUEDATEVALUE (date_text) Converts a date in the form of text to a number t | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 829 | DAYDAY (serial_number) Returns the day of the month, a number from 1 to 31. | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 830 | DAYSDAYS (end_date, start_date) Returns the number of days between the two dates | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 831 | DAYS360DAYS360 (start_date, end_date, [method]) Returns the number of days betwe | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 832 | EDATEEDATE (start_date, months) Returns the serial number of the date that is th | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 833 | EOMONTHEOMONTH (start_date, months) Returns the serial number of the last day of | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 834 | HOURHOUR (serial_number) Returns the hour as a number from 0 (12:00 A.M.) to 23 | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 835 | ISOWEEKNUMISOWEEKNUM (date) Returns the ISO week number in the year for a given | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 836 | MINUTEMINUTE (serial_number) Returns the minute, a number from 0 to 59. | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 837 | MONTHMONTH (serial_number) Returns the month, a number from 1 (January) to 12 (D | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 838 | NETWORKDAYSNETWORKDAYS (start_date, end_date, [holidays]) Returns the number of | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 839 | NETWORKDAYS.INTLNETWORKDAYS.INTL (start_date, end_date, [weekend], [holidays]) R | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 840 | NOWNOW () Returns the current date and time formatted as a date and time. | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 841 | SECONDSECOND (serial_number) Returns the second, a number from 0 to 59. | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 842 | TIMETIME (hour, minute, second) Converts hours, minutes, and seconds given as nu | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 843 | TIMEVALUETIMEVALUE (time_text) Converts a text time to an Excel serial number fo | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 844 | TODAYTODAY () Returns the current date formatted as a date. | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 845 | WEEKDAYWEEKDAY (serial_number, [return_type]) Returns a number from 1 to 7 ident | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 846 | WEEKNUMWEEKNUM (serial_number, [return_type]) Returns the week number in the yea | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 847 | WORKDAYWORKDAY (start_date, days, [holidays]) Returns the serial number of the d | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 848 | WORKDAY.INTLWORKDAY.INTL (start_date, days, [weekend], [holidays]) Returns the s | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 849 | YEARYEAR (serial_number) Returns the year of a date, an integer in the range 190 | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 850 | YEARFRACYEARFRAC (start_date, end_date, [basis]) Returns the year fraction repre | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 851 | Insert Function... | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > Lookup & Reference ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 852 | ADDRESSADDRESS (row_num, column_num, [abs_num], [a1], [sheet_text]) Creates a ce | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 853 | AREASAREAS (reference) Returns the number of areas in a reference. An area is a | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 854 | CHOOSECHOOSE (index_num, value1, [value2], ...) Chooses a value or action to per | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 855 | CHOOSECOLSCHOOSECOLS (array, col_num1, [col_num2], ...) Returns columns from an | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 856 | CHOOSEROWSCHOOSEROWS (array, row_num1, [row_num2], ...) Returns rows from an arr | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 857 | COLUMNCOLUMN ([reference]) Returns the column number of a reference | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 858 | COLUMNSCOLUMNS (array) Returns the number of columns in an array or reference | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 859 | DROPDROP (array, rows, [columns]) Drops rows or columns from array start or end. | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 860 | EXPANDEXPAND (array, rows, [columns], [pad_with]) Expands an array to the specif | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 861 | FIELDVALUEFIELDVALUE (value, field_name) Extracts a value from a field of a give | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 862 | FILTERFILTER (array, include, [if_empty]) Filter a range or array | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 863 | FORMULATEXTFORMULATEXT (reference) Returns a formula as a string | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 864 | GETPIVOTDATAGETPIVOTDATA (data_field, pivot_table, [field], [item], ...) Extract | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 865 | GROUPBYGROUPBY (row_fields, values, function, [field_headers], [total_depth], [s | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 866 | HLOOKUPHLOOKUP (lookup_value, table_array, row_index_num, [range_lookup]) Looks | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 867 | HSTACKHSTACK (array1, [array2], ...) Horizontally stacks arrays into one array. | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 868 | HYPERLINKHYPERLINK (link_location, [friendly_name]) Creates a shortcut or jump t | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 869 | IMAGEIMAGE (source, [alt_text], [sizing], [height], [width]) Returns an image fr | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 870 | INDEXINDEX (...) Returns a value or reference of the cell at the intersection of | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 871 | INDIRECTINDIRECT (ref_text, [a1]) Returns the reference specified by a text stri | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 872 | LOOKUPLOOKUP (...) Looks up a value either from a one-row or one-column range or | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 873 | MATCHMATCH (lookup_value, lookup_array, [match_type]) Returns the relative posit | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 874 | OFFSETOFFSET (reference, rows, cols, [height], [width]) Returns a reference to a | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 875 | PIVOTBYPIVOTBY (row_fields, col_fields, values, function, [field_headers], [row_ | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 876 | PYPY (...) | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 877 | ROWROW ([reference]) Returns the row number of a reference | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 878 | ROWSROWS (array) Returns the number of rows in a reference or array | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 879 | SORTSORT (array, [sort_index], [sort_order], [by_col]) Sorts a range or array | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 880 | SORTBYSORTBY (array, by_array, [sort_order], ...) Sorts a range or array based o | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 881 | TAKETAKE (array, rows, [columns]) Returns rows or columns from array start or en | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 882 | TOCOLTOCOL (array, [ignore], [scan_by_column]) Returns the array as one column. | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 883 | TOROWTOROW (array, [ignore], [scan_by_column]) Returns the array as one row. | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 884 | TRANSPOSETRANSPOSE (array) Converts a vertical range of cells to a horizontal ra | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 885 | TRIMRANGETRIMRANGE (range, [row_trim_mode], [col_trim_mode]) Trims a range to th | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 886 | UNIQUEUNIQUE (array, [by_col], [exactly_once]) Returns the unique values from a | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 887 | VLOOKUPVLOOKUP (lookup_value, table_array, col_index_num, [range_lookup]) Looks | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 888 | VSTACKVSTACK (array1, [array2], ...) Vertically stacks arrays into one array. | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 889 | WRAPCOLSWRAPCOLS (vector, wrap_count, [pad_with]) Wraps a row or column vector a | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 890 | WRAPROWSWRAPROWS (vector, wrap_count, [pad_with]) Wraps a row or column vector a | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 891 | XLOOKUPXLOOKUP (lookup_value, lookup_array, return_array, [if_not_found], [match | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 892 | XMATCHXMATCH (lookup_value, lookup_array, [match_mode], [search_mode]) Returns t | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 893 | Insert Function... | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > Math & Trig ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 894 | ABSABS (number) Returns the absolute value of a number, a number without its sig | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 895 | ACOSACOS (number) Returns the arccosine of a number, in radians in the range 0 t | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 896 | ACOSHACOSH (number) Returns the inverse hyperbolic cosine of a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 897 | ACOTACOT (number) Returns the arccotangent of a number, in radians in the range | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 898 | ACOTHACOTH (number) Returns the inverse hyperbolic cotangent of a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 899 | AGGREGATEAGGREGATE (...) Returns an aggregate in a list or database | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 900 | ARABICARABIC (text) Converts a Roman numeral to Arabic | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 901 | ASINASIN (number) Returns the arcsine of a number in radians, in the range -Pi/2 | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 902 | ASINHASINH (number) Returns the inverse hyperbolic sine of a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 903 | ATANATAN (number) Returns the arctangent of a number in radians, in the range -P | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 904 | ATAN2ATAN2 (x_num, y_num) Returns the arctangent of the specified x- and y- coor | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 905 | ATANHATANH (number) Returns the inverse hyperbolic tangent of a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 906 | BASEBASE (number, radix, [min_length]) Converts a number into a text representat | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 907 | CEILING.MATHCEILING.MATH (number, [significance], [mode]) Rounds a number up, to | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 908 | COMBINCOMBIN (number, number_chosen) Returns the number of combinations for a gi | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 909 | COMBINACOMBINA (number, number_chosen) Returns the number of combinations with r | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 910 | COSCOS (number) Returns the cosine of an angle | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 911 | COSHCOSH (number) Returns the hyperbolic cosine of a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 912 | COTCOT (number) Returns the cotangent of an angle | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 913 | COTHCOTH (number) Returns the hyperbolic cotangent of a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 914 | CSCCSC (number) Returns the cosecant of an angle | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 915 | CSCHCSCH (number) Returns the hyperbolic cosecant of an angle | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 916 | DECIMALDECIMAL (number, radix) Converts a text representation of a number in a g | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 917 | DEGREESDEGREES (angle) Converts radians to degrees | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 918 | EVENEVEN (number) Rounds a positive number up and negative number down to the ne | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 919 | EXPEXP (number) Returns e raised to the power of a given number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 920 | FACTFACT (number) Returns the factorial of a number, equal to 1*2*3*...* Number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 921 | FACTDOUBLEFACTDOUBLE (number) Returns the double factorial of a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 922 | FLOOR.MATHFLOOR.MATH (number, [significance], [mode]) Rounds a number down, to t | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 923 | GCDGCD (number1, [number2], ...) Returns the greatest common divisor | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 924 | INTINT (number) Rounds a number down to the nearest integer | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 925 | LCMLCM (number1, [number2], ...) Returns the least common multiple | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 926 | LNLN (number) Returns the natural logarithm of a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 927 | LOGLOG (number, [base]) Returns the logarithm of a number to the base you specif | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 928 | LOG10LOG10 (number) Returns the base-10 logarithm of a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 929 | MDETERMMDETERM (array) Returns the matrix determinant of an array | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 930 | MINVERSEMINVERSE (array) Returns the inverse matrix for the matrix stored in an | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 931 | MMULTMMULT (array1, array2) Returns the matrix product of two arrays, an array w | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 932 | MODMOD (number, divisor) Returns the remainder after a number is divided by a di | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 933 | MROUNDMROUND (number, multiple) Returns a number rounded to the desired multiple | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 934 | MULTINOMIALMULTINOMIAL (number1, [number2], ...) Returns the multinomial of a se | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 935 | MUNITMUNIT (dimension) Returns the unit matrix for the specified dimension | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 936 | ODDODD (number) Rounds a positive number up and negative number down to the near | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 937 | PERCENTOFPERCENTOF (data_subset, data_all) Returns the percentage of a subset of | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 938 | PIPI () Returns the value of Pi, 3.14159265358979, accurate to 15 digits | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 939 | POWERPOWER (number, power) Returns the result of a number raised to a power | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 940 | PRODUCTPRODUCT (number1, [number2], ...) Multiplies all the numbers given as arg | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 941 | QUOTIENTQUOTIENT (numerator, denominator) Returns the integer portion of a divis | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 942 | RADIANSRADIANS (angle) Converts degrees to radians | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 943 | RANDRAND () Returns a random number greater than or equal to 0 and less than 1, | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 944 | RANDARRAYRANDARRAY ([rows], [columns], [min], [max], [integer]) Returns an array | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 945 | RANDBETWEENRANDBETWEEN (bottom, top) Returns a random number between the numbers | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 946 | ROMANROMAN (number, [form]) Converts an Arabic numeral to Roman, as text | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 947 | ROUNDROUND (number, num_digits) Rounds a number to a specified number of digits | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 948 | ROUNDDOWNROUNDDOWN (number, num_digits) Rounds a number down, toward zero | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 949 | ROUNDUPROUNDUP (number, num_digits) Rounds a number up, away from zero | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 950 | SECSEC (number) Returns the secant of an angle | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 951 | SECHSECH (number) Returns the hyperbolic secant of an angle | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 952 | SEQUENCESEQUENCE (rows, [columns], [start], [step]) Returns a sequence of number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 953 | SERIESSUMSERIESSUM (x, n, m, coefficients) Returns the sum of a power series bas | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 954 | SIGNSIGN (number) Returns the sign of a number: 1 if the number is positive, zer | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 955 | SINSIN (number) Returns the sine of an angle | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 956 | SINHSINH (number) Returns the hyperbolic sine of a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 957 | SQRTSQRT (number) Returns the square root of a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 958 | SQRTPISQRTPI (number) Returns the square root of (number * Pi) | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 959 | SUBTOTALSUBTOTAL (function_num, ref1, ...) Returns a subtotal in a list or datab | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 960 | SUMSUM (number1, [number2], ...) Adds all the numbers in a range of cells | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 961 | SUMIFSUMIF (range, criteria, [sum_range]) Adds the cells specified by a given co | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 962 | SUMIFSSUMIFS (sum_range, criteria_range, criteria, ...) Adds the cells specified | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 963 | SUMPRODUCTSUMPRODUCT (array1, [array2], [array3], ...) Returns the sum of the pr | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 964 | SUMSQSUMSQ (number1, [number2], ...) Returns the sum of the squares of the argum | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 965 | SUMX2MY2SUMX2MY2 (array_x, array_y) Sums the differences between the squares of | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 966 | SUMX2PY2SUMX2PY2 (array_x, array_y) Returns the sum total of the sums of squares | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 967 | SUMXMY2SUMXMY2 (array_x, array_y) Sums the squares of the differences in two cor | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 968 | TANTAN (number) Returns the tangent of an angle | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 969 | TANHTANH (number) Returns the hyperbolic tangent of a number | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 970 | TRUNCTRUNC (number, [num_digits]) Truncates a number to an integer by removing t | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 971 | Insert Function... | — | menu item | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > More Functions ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 972 | Statistical | 统计 | submenu ▸ | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 973 | Engineering | 工程 | submenu ▸ | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 974 | Cube | 多维数据集 | submenu ▸ | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 975 | Information | 信息 | submenu ▸ | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Formulas > Calculation Options ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 976 | Automatic | 自动 | checkbox | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 977 | Automatic Except for Data Tables | 除数据表外均为自动 | checkbox | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 978 | Manual | 手动 | checkbox | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 979 | Compatibility Version | 兼容性版本 | submenu ▸ | few/occasional | function menu; most users type functions instead | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Data > Get & Transform Data

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 980 | Get Data | 获取数据 | split button | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: external data / cloud services |
| 981 | From Table/Range | 从表格/区域 | button | many/occasional | needs a tab switch; once per workbook | **REMOVED** | needs Microsoft's servers or other people: external data / store |
| 982 | Data from Picture | 来自图片的数据 | button | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: external data / cloud services |
| 983 | Data from Power BI | 来自 Power BI 的数据 | button | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: external data / cloud services |

### Ribbon > Data > Queries & Connections

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 984 | Refresh | 刷新 | button | few/occasional | needs a tab switch; disabled in the test workbook | **LOCAL** | recalculates and refreshes the PivotTable at the selection |
| 985 | Refresh All | 全部刷新 | button | few/occasional | needs a tab switch | **LOCAL** | recalculates and refreshes every PivotTable |
| 986 | Queries & Connections | 查询和连接 | button | few/occasional | needs a tab switch | **REMOVED** | external data connections |
| 987 | Workbook Links | — | button | many/occasional | needs a tab switch; once per workbook | **LOCAL** | lists formulas that point to other workbooks; Break Links |

### Ribbon > Data > Data Types

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 988 | Convert to Stocks Convert cells with company names or ticker symbols, like "MSFT | — | option (radio) | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: data types (Bing / online data) |
| 989 | Convert to currency pairs Convert cells with currency pairs separated by "/" or | — | option (radio) | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: data types (Bing / online data) |
| 990 | Convert to Geography Convert cells with countries/regions or cities, like "Londo | — | option (radio) | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: data types (Bing / online data) |
| 991 | Convert to Data Type | 工作簿链接 | dropdown | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: data types (Bing / online data) |

### Ribbon > Data > Sort & Filter

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 992 | Sort Ascending | 升序排序 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 993 | Sort Descending | 降序排序 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 994 | Custom Sort | 自定义排序 | button | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 995 | Filter | 筛选 | toggle | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 996 | Clear | 清除 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook; disabled in the test workbook | **CODE** |  |
| 997 | Reapply | 重新应用 | button | few/occasional | needs a tab switch; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Data > Data Tools

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 998 | Split Text to Columns | 将文本拆分为列 | button | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 999 | Flash Fill | 快速填充 | button | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1000 | Remove Duplicates | 删除重复值 | button | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1001 | Data Validation | 数据验证 | button | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Data > Outline

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1002 | Group | 组合 | split button | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1003 | Ungroup | 取消组合 | split button | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Data > Get Data ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1004 | Get Data... | 获取数据... | menu item | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: external data / cloud services |
| 1005 | Launch Power Query Editor... | 启动 Power Query 编辑器... | menu item | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: external data / cloud services |
| 1006 | Data Source Settings... | 数据源设置... | menu item | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: external data / cloud services |

### Ribbon > Data > Convert to Data Type ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1007 | Convert to Stocks Convert cells with company names or ticker symbols, like "MSFT | — | option (radio) | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: data types (Bing / online data) |
| 1008 | Convert to currency pairs Convert cells with currency pairs separated by "/" or | — | option (radio) | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: data types (Bing / online data) |
| 1009 | Convert to Geography Convert cells with countries/regions or cities, like "Londo | — | option (radio) | few/occasional | needs a tab switch | **REMOVED** | needs Microsoft's servers or other people: data types (Bing / online data) |

### Ribbon > Data > Group ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1010 | Group Rows | 组合行 | menu item | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1011 | Group Columns | 组合列 | menu item | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Data > Ungroup ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1012 | Ungroup Rows | 取消组合行 | menu item | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1013 | Ungroup Columns | 取消组合列 | menu item | many/occasional | needs a tab switch; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Review > Comments

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1014 | New Comment | 新建批注 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **LOCAL** | comments are notes-to-self kept with the workbook |
| 1015 | Show Comments | 显示批注 | toggle | few/occasional | needs a tab switch; rarely used in a typical workbook | **LOCAL** | comments are notes-to-self kept with the workbook |
| 1016 | Previous Comment | 上一条评论 | button | few/occasional | needs a tab switch; rarely used in a typical workbook; disabled in the test workbook | **LOCAL** | comments are notes-to-self kept with the workbook |
| 1017 | Next Comment | 下一条评论 | button | few/occasional | needs a tab switch; rarely used in a typical workbook; disabled in the test workbook | **LOCAL** | comments are notes-to-self kept with the workbook |
| 1018 | Delete Comment | 删除批注 | button | few/occasional | needs a tab switch; rarely used in a typical workbook; disabled in the test workbook | **LOCAL** | comments are notes-to-self kept with the workbook |

### Ribbon > Review > Changes

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1019 | Show Changes | 显示修订 | toggle | few/occasional | needs a tab switch; rarely used in a typical workbook | **LOCAL** | local change list / local version history |
| 1020 | Version History | 版本历史记录 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **LOCAL** | local change list / local version history |

### Ribbon > Review > Proofing

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1021 | Spelling | 拼写 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **AI** | Claude reads every text cell (getRows) and fixes typos with setCells; one undo step; lists old → new |
| 1022 | Accessibility | 辅助功能 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1023 | Performance | 性能 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1024 | Workbook Statistics | 工作簿统计信息 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Review > Protection

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1025 | Manage Protection | 管理保护 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1026 | Pause Protection | 暂停保护 | button | few/occasional | needs a tab switch; rarely used in a typical workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Review > Notes

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1027 | Notes | 备注 | dropdown | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Review > Notes ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1028 | New Note | 新建笔记 | menu item | many/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1029 | Delete Note | 删除备注 | menu item | few/occasional | needs a tab switch; rarely used in a typical workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1030 | Previous Note | 上一条备注 | menu item | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1031 | Next Note | 下一条备注 | menu item | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1032 | Show/Hide Note | 显示/隐藏备注 | menu item | few/occasional | needs a tab switch; rarely used in a typical workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1033 | Show All Notes | 显示所有备注 | checkbox | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1034 | Convert Note to Comment | 将备注转换为注释 | menu item | few/occasional | needs a tab switch; rarely used in a typical workbook; disabled in the test workbook | **LOCAL** | note becomes a local comment |
| 1035 | Convert All Notes | 转换所有注释 | menu item | few/occasional | needs a tab switch; rarely used in a typical workbook; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > View > Sheet View

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1036 | Default | 默认 | combobox | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1037 | Save | 保存 | button | few/occasional | needs a tab switch; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1038 | New Sheet View | 新建工作表视图 | button | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1039 | Options | — | button | few/occasional | needs a tab switch; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1040 | Exit View | 退出视图 | button | few/occasional | needs a tab switch; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > View > Zoom

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1041 | 100% | — | combobox | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1042 | Zoom to 100% | 缩放至 100% | button | many/occasional | needs a tab switch; set once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > View > Window

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1043 | New Window | 新窗口 | button | few/occasional | needs a tab switch | **OWNER DECIDES** | a second browser window on the same workbook: artifacts can't open windows; would need the desktop app API |
| 1044 | Freeze Panes | 冻结窗格 | dropdown | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1045 | Full Screen | 全屏 | toggle | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > View > Show

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1046 | Navigation | 导航 | button | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1047 | Headings | 标题 | checkbox | many/occasional | needs a tab switch; set once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1048 | Gridlines | 网格线 | checkbox | many/occasional | needs a tab switch; set once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1049 | Formula Bar | 编辑栏 | checkbox | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1050 | Data Type Icons | 数据类型图标 | checkbox | few/occasional | needs a tab switch | **REMOVED** | Stocks/Geography data types are an online service |
| 1051 | Focus Cell | 焦点单元格 | split button | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > View > Views

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1052 | Immersive Reader | 沉浸式阅读器 | toggle | few/occasional | needs a tab switch | **REMOVED** | Microsoft Learning Tools service |

### Ribbon > View > Freeze Panes ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1053 | Freeze at selection | 选择时冻结 | menu item | many/occasional | needs a tab switch; set once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1054 | Top Row | 首行 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1055 | Up to Row 1 | 最多 2 行 | menu item | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1056 | First Column | 首列 | menu item | many/occasional | needs a tab switch; set once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1057 | Up to Column A | 最多 A 列 | menu item | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > View > Focus Cell ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1058 | Focus CellFocus Cell Highlight the column and row of the active cell you're work | 焦点单元格焦点单元格 突出显示正在使用的活动单元格的列和行。 | checkbox | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1059 | Focus Cell Color | 焦点单元格颜色 | submenu ▸ | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > View > Focus Cell ▾ > Focus Cell Color ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1060 | colour swatch grid (70 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | few/occasional | needs a tab switch | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Help > Help

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1061 | Help | 帮助 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **LOCAL** | local help pane |
| 1062 | Keyboard Shortcuts | 键盘快捷方式 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **LOCAL** | local dialog |
| 1063 | Function List | 函数列表 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **LOCAL** | local list of every function this app calculates |

### Ribbon > Help > What's New

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1064 | What's New | 新增功能 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **LOCAL** | local notes |

### Ribbon > Help > Support & Feedback

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1065 | Feedback | 反馈 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **REMOVED** | feedback to Microsoft |
| 1066 | Contact Support | 联系支持人员 | button | few/occasional | needs a tab switch; rarely used in a typical workbook | **REMOVED** | Microsoft support service |

### Ribbon > Draw > Drawing Tools

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1067 | Select | 选择 | toggle | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1068 | Eraser | 橡皮擦 | toggle | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1069 | Pen | 笔 | toggle | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1070 | Highlighter | 荧光笔 | toggle | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1071 | Action Pen | 操作笔 | toggle | few/occasional | needs a tab switch; rarely used in a typical workbook | **AI** | pen marks + Claude asks what they mean, then applyOps |

### Ribbon > Draw > Input Mode

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1072 | Draw with Touch | 通过触摸绘制 | toggle | few/occasional | needs a tab switch; rarely used in a typical workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Table Design (contextual) > Properties

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1073 | Table1 | — | text box | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1074 | Alt Text | 替代文字 | button | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1075 | Resize Table | 重设表格大小 | button | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Table Design (contextual) > Insert Slicer

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1076 | Insert Slicer | 插入切片器 | button | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Table Design (contextual) > Tools

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1077 | Remove Duplicates | 删除重复值 | button | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1078 | Convert To Range | 转换为区域 | button | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Table Design (contextual) > External Table Data

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1079 | Refresh All | 全部刷新 | button | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **LOCAL** | recalculates and refreshes PivotTables |

### Ribbon > Table Design (contextual) > Table Style Options

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1080 | Header Row | 标题行 | checkbox | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1081 | Total Row | 总计行 | checkbox | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1082 | Banded Rows | 镶边行 | checkbox | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1083 | First Column | 首列 | checkbox | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1084 | Last Column | 最后一列 | checkbox | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1085 | Banded Columns | 镶边列 | checkbox | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1086 | Filter Button | 筛选器按钮 | checkbox | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Table Design (contextual) > Table Styles

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1087 | Light Green, Table Style Light 21 | 浅绿色, 表样式 浅色 21 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1088 | Light Gray, Table Style Medium 1 | 浅灰色, 表样式 中等 1 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1089 | Blue, Table Style Medium 2 | 蓝色, 表样式 中等 2 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1090 | Orange, Table Style Medium 3 | 橙色, 表样式 中等 3 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1091 | Gray, Table Style Medium 4 | 灰色, 表样式 中等 4 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1092 | Gold, Table Style Medium 5 | 金色, 表样式 中等 5 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1093 | Blue, Table Style Medium 6 | 蓝色, 表样式 中等 6 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1094 | More Table Styles | 其他表格样式 | dropdown | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Table Design (contextual) > More Table Styles ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1095 | None | — | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1096 | Light Gray, Table Style Light 1 | 浅灰色, 表样式 浅色 1 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1097 | Light Blue, Table Style Light 2 | 浅蓝色, 表样式 浅色 2 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1098 | Light Orange, Table Style Light 3 | 浅橙色, 表样式 浅色 3 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1099 | Light Gray, Table Style Light 4 | 浅灰色, 表样式 浅色 4 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1100 | Light Yellow, Table Style Light 5 | 浅黄, 表样式 浅色 5 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1101 | Light Blue, Table Style Light 6 | 浅蓝色, 表样式 浅色 6 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1102 | Light Green, Table Style Light 7 | 浅绿色, 表样式 浅色 7 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1103 | White, Table Style Light 8 | 白色, 表样式 浅色 8 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1104 | Blue, Table Style Light 9 | 蓝色, 表样式 浅色 9 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1105 | Orange, Table Style Light 10 | 橙色, 表样式 浅色 10 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1106 | Gray, Table Style Light 11 | 灰色, 表样式 浅色 11 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1107 | Gold, Table Style Light 12 | 金色, 表样式 浅色 12 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1108 | Blue, Table Style Light 13 | 蓝色, 表样式 浅色 13 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1109 | Green, Table Style Light 14 | 绿色, 表样式 浅色 14 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1110 | Light Gray, Table Style Light 15 | 浅灰色, 表样式 浅色 15 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1111 | Light Blue, Table Style Light 16 | 浅蓝色, 表样式 浅色 16 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1112 | Light Orange, Table Style Light 17 | 浅橙色, 表样式 浅色 17 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1113 | Light Gray, Table Style Light 18 | 浅灰色, 表样式 浅色 18 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1114 | Light Yellow, Table Style Light 19 | 浅黄, 表样式 浅色 19 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1115 | Light Blue, Table Style Light 20 | 浅蓝色, 表样式 浅色 20 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1116 | Light Green, Table Style Light 21 | 浅绿色, 表样式 浅色 21 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1117 | Light Gray, Table Style Medium 1 | 浅灰色, 表样式 中等 1 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1118 | Blue, Table Style Medium 2 | 蓝色, 表样式 中等 2 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1119 | Orange, Table Style Medium 3 | 橙色, 表样式 中等 3 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1120 | Gray, Table Style Medium 4 | 灰色, 表样式 中等 4 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1121 | Gold, Table Style Medium 5 | 金色, 表样式 中等 5 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1122 | Blue, Table Style Medium 6 | 蓝色, 表样式 中等 6 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1123 | Green, Table Style Medium 7 | 绿色, 表样式 中等 7 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1124 | Gray, Table Style Medium 8 | 灰色, 表样式 中等 8 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1125 | Blue, Table Style Medium 9 | 蓝色, 表样式 中等 9 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1126 | Orange, Table Style Medium 10 | 橙色, 表样式 中等 10 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1127 | Gray, Table Style Medium 11 | 灰色, 表样式 中等 11 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1128 | Gold, Table Style Medium 12 | 金色, 表样式 中等 12 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1129 | Blue, Table Style Medium 13 | 蓝色, 表样式 中等 13 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1130 | Green, Table Style Medium 14 | 绿色, 表样式 中等 14 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1131 | Light Gray, Table Style Medium 15 | 浅灰色, 表样式 中等 15 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1132 | Blue, Table Style Medium 16 | 蓝色, 表样式 中等 16 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1133 | Orange, Table Style Medium 17 | 橙色, 表样式 中等 17 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1134 | Gray, Table Style Medium 18 | 灰色, 表样式 中等 18 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1135 | Gold, Table Style Medium 19 | 金色, 表样式 中等 19 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1136 | Blue, Table Style Medium 20 | 蓝色, 表样式 中等 20 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1137 | Green, Table Style Medium 21 | 绿色, 表样式 中等 21 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1138 | Gray, Table Style Medium 22 | 灰色, 表样式 中等 22 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1139 | Light Blue, Table Style Medium 23 | 浅蓝色, 表样式 中等 23 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1140 | Light Orange, Table Style Medium 24 | 浅橙色, 表样式 中等 24 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1141 | Light Gray, Table Style Medium 25 | 浅灰色, 表样式 中等 25 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1142 | Light Yellow, Table Style Medium 26 | 浅黄, 表样式 中等 26 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1143 | Light Blue, Table Style Medium 27 | 浅蓝色, 表样式 中等 27 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1144 | Light Green, Table Style Medium 28 | 浅绿色, 表样式 中等 28 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1145 | Dark Gray, Table Style Dark 1 | 深灰色, 表样式 深色 1 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1146 | Dark Blue, Table Style Dark 2 | 深蓝色, 表样式 深色 2 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1147 | Brown, Table Style Dark 3 | 褐色, 表样式 深色 3 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1148 | Gray, Table Style Dark 4 | 灰色, 表样式 深色 4 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1149 | Dark Yellow, Table Style Dark 5 | 深黄, 表样式 深色 5 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1150 | Blue, Table Style Dark 6 | 蓝色, 表样式 深色 6 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1151 | Dark Green, Table Style Dark 7 | 深绿色, 表样式 深色 7 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1152 | Gray, Table Style Dark 8 | 灰色, 表样式 深色 8 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1153 | Orange, Table Style Dark 9 | 橙色, 表样式 深色 9 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1154 | Gold, Table Style Dark 10 | 金色, 表样式 深色 10 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1155 | Green, Table Style Dark 11 | 绿色, 表样式 深色 11 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1156 | 61 table styles (Light 1–21, Medium 1–28, Dark 1–11 + None), same list as Home > Format As Table | — | gallery | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Data

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1157 | Switch Row/Column | 切换行/列 | button | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1158 | Select Data | 选择数据 | button | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Change Chart Type

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1159 | Column | 柱形图 | dropdown | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1160 | Line | 折线图 | dropdown | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1161 | Scatter | 散点图 | dropdown | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1162 | Pie | 饼图 | dropdown | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1163 | Bar | 条形图 | dropdown | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1164 | Statistical | 统计图 | dropdown | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1165 | Combo | 组合图 | dropdown | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1166 | Other Charts | 其他图表 | dropdown | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Labels

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1167 | Chart Title | 图表标题 | dropdown | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1168 | Axis Titles | 坐标轴标题 | dropdown | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1169 | Legend | 图例项 | dropdown | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1170 | Data Labels | 数据标签 | dropdown | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1171 | Data Table | 数据表 | dropdown | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Axes

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1172 | Axes | 坐标轴 | dropdown | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1173 | Gridlines | 网格线 | dropdown | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Format

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1174 | Format | 格式 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Ribbon > Chart (contextual) > Column ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1175 | Clustered Column Compare values across categories by using vertical rectangles. | 簇状柱形图 使用垂直矩形跨类别跨类别比较数值大小。 如果类别的顺序不重要或不用于显示项目计数(如直方图)，请使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1176 | Stacked Column Compare the contribution of each value to a total across categori | 堆积柱形图 使用垂直矩形跨类别比较每个数值占总数值的大小。 使用该图可跨一个类别的各个系列强调总数值。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1177 | 100% Stacked Column Compare the percentage that each value contributes to a tota | 百分比堆积柱形图 使用垂直矩形比较相交于类别轴上的每个数值占总数值的百分比。 使用该图可强调每个数据系列的比例。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Line ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1178 | Line Display trend over time (dates, years) or ordered categories. Useful when t | 折线图 显示随时间(日期、年)或有序类别变化的趋势线。 如果有许多数据点，并且顺序很重要，则可使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1179 | Stacked Line Display the trend of the contribution of each value over time or or | 堆积折线图 显示每个数值所占大小随时间或有序类别变化的趋势线。 可以考虑改用堆积面积图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1180 | 100% Stacked Line Display the trend of the percentage each value contributes ove | 百分比堆积折线图 显示每个数值所占百分比随时间或有序类别变化的趋势线。 可以考虑改用百分比堆积面积图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1181 | Line with Markers Display trend over time (dates, years) or ordered categories. | 带数据标记的折线图 显示随时间(日期、年)或有序类别变化的趋势线。 如果有许多数据点，则可使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1182 | Stacked Line with Markers Display the trend of the contribution of each value ov | 带数据标记的堆积折线图 显示每个数值所占大小随时间或有序类别变化的趋势线。 可以考虑改用堆积面积图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1183 | 100% Stacked Line with Markers Display the trend of the percentage each value co | 带数据标记的百分比堆积折线图 显示每个数值所占百分比随时间或有序类别变化的趋势线。 可以考虑改用百分比堆积面积图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Scatter ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1184 | Scatter with only Markers Compare pairs of values. Use it when the values are no | 仅带数据标记的散点图 比较成对的数值。 如果数值不以 X 轴为顺序，或者表示独立的度量，则可使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1185 | Scatter with Smooth Lines and Markers Compare pairs of values. Use it when there | 带平滑线和数据标记的散点图 比较成对的数值。 如果有多个以 X 轴为顺序的数据点，并且这些数据表示函数，则可使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1186 | Scatter with Smooth Lines Compare pairs of values. Use it when there are many da | 带平滑线的散点图 比较成对的数值。 如果有许多以 X 轴为顺序的数据点，并且这些数据表示函数，则可使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1187 | Scatter with Straight Lines and Markers Compare pairs of values. Use it when the | 带直线和数据标记的散点图 比较成对的数值。 如果有多个以 X 轴为顺序的数据点，并且这些数据表示独立的数值，则可使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1188 | Scatter with Straight Lines Compare pairs of values. Use it when there are many | 带直线的散点图 比较成对的数值。 如果有许多以 X 轴为顺序的数据点，并且这些数据表示独立的样本，则可使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1189 | Bubble Compare three sets of values or pairs of data and show relationships betw | 气泡 比较三组值或数据对，并显示值集之间的关系。 当您有第三个值可以用来确定气泡的相对大小时使用。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |

### Ribbon > Chart (contextual) > Pie ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1190 | Pie Display the contribution of each value to a total. Use it when the values ca | 饼图 显示每个值占总值的比例。 各个值可以相加，或仅有一个数据系列且所有值均为正值时，可使用饼图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1191 | Doughnut Display the contribution of each value to a total like a pie chart, but | 圆环图 类似于饼图，可显示每个数值占总数值的大小，但可包含多个系列。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Bar ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1192 | Clustered Bar Compare values across categories using horizontal rectangles.Use i | 簇状条形图 使用水平矩形比较各类别的值。如果图表上的值表示持续时间，或者类别文本很长，请使用这种图表。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1193 | Stacked Bar Compare the contribution of each value to a total across categories | 堆积条形图 使用水平矩形比较相交于类别轴上的每个数值占总数值的大小。 如果图表上的数值表示持续时间，或者类别文本很长，则可使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1194 | 100% Stacked Bar Compare the percentage each value contributes to a total across | 百分比堆积条形图 使用水平矩形比较相交于类别轴上的每个数值占总数值的百分比。 如果图表上的数值表示持续时间，或者类别文本很长时，则可使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Statistical ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1195 | Histogram Show the distribution of the data grouped into bins. | 直方图 显示分组到区间中的数据的分布。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 1196 | Pareto Show the relative proportion of each factor to the total. Show the most s | 排列图 显示每个因素相对于总数的比例。 显示数据中最重要的因素。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 1197 | Box and Whisker Display variation within a set of data. | 箱形图 显示一组数据中的变体。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |

### Ribbon > Chart (contextual) > Combo ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1198 | Column Clustered - Line Highlight different types of information. Use it when yo | 列聚集 - 行 突出显示不同类型的信息。 如果有混合类型的数据，请使用它。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1199 | Column Clustered - Line on Secondary Axis Highlight different types of informati | 聚集列 - 次坐标轴 上的线突出显示不同类型的信息。 当具有混合类型的数据以及图表中的值范围差异很大时，请使用它。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1200 | Stacked Area - Column Clustered Highlight different types of information Use it | 受约束的区域 - 列聚集 突出显示不同类型的信息 当你具有混合类型的数据并且图表中的值范围差异很大时，请使用它。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |

### Ribbon > Chart (contextual) > Other Charts ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1201 | Area Display the trend of values over time or categories. | 面积图 显示各种数值随时间或类别变化的趋势线。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1202 | Stacked Area Display the trend of the contribution of each value over time or ca | 堆积面积图 显示每个数值所占大小随时间或类别变化的趋势线。 使用该图可强调某个类别相交于系列轴上的数值的趋势线。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1203 | 100% Stacked Area Display the trend of the percentage each value contributes ove | 百分比堆积面积图 显示每个数值所占百分比随时间或有序类别变化的趋势线。 使用该图可强调每个系列的比例趋势线。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1204 | Treemap Compare values across hierarchy levels. Show proportions within hierarch | 树状图 比较不同层次结构级别的值。 将层次结构级别内的比例显示为环。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 1205 | Sunburst Compare values across hierarchy levels. Show proportions within hierarc | 旭日图 比较不同层次结构级别的值。 将层次结构级别内的比例显示为环。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 1206 | Waterfall Show cumulative effect of a series of positive and negative values. | 瀑布图 显示一系列正值和负值的累积效果。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1207 | Radar Display values relative to a center point. Use it when the categories are | 雷达图 显示相对于中心点的数值。 如果不能直接比较类别，则可使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 1208 | Radar with Markers Display values relative to a center point. Use it when the ca | 带数据标记的雷达图 显示相对于中心点的数值。 如果不能直接比较类别，则可使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 1209 | Filled Radar Display values relative to a center point. Use it when the categori | 填充雷达图 显示相对于中心点的数值。 如果不能直接比较类别，则可使用该图。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **AI** | Claude builds the closest chart this app draws, with a helper table of formulas (chart + setCells ops), and says how it differs |
| 1210 | Funnel Show progressively smaller stages in a process. | 漏斗图 显示进程中逐渐变小的阶段。 | option (radio) | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Chart Title ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1211 | NoneDo not display a chart Title | — | menu item | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1212 | Centered Overlay TitleOverlay centered Title on chart without resizing chart | — | menu item | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1213 | Above ChartDisplay Title at top of chart area and resize chart | — | menu item | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1214 | Edit Chart Title...Edit the Title... | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Axis Titles ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1215 | Primary Horizontal Axis Title | — | submenu ▸ | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1216 | Primary Vertical Axis Title | — | submenu ▸ | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Legend ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1217 | NoneTurn off Legend | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1218 | Show Legend at RightShow Legend and align right | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1219 | Show Legend at TopShow Legend and align top | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1220 | Show Legend at LeftShow Legend and align left | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1221 | Show Legend at BottomShow Legend and align bottom | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1222 | Overlay Legend at LeftShow Legend at left of the chart without resizing | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1223 | Overlay Legend at RightShow Legend at right of the chart without resizing | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Data Labels ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1224 | NoneTurn off Data Labels for selection | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1225 | CenterDisplay Data Labels and position centered on the data point(s) | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1226 | Inside EndDisplay Data Labels and position inside the end of data point(s) | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1227 | Inside BaseDisplay Data Labels and position inside the base of data point(s) | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1228 | Outside EndDisplay Data Labels and position outside the end of data point(s) | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Data Table ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1229 | NoneDo not show Data Table | — | menu item | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1230 | Show Data TableShow Data Table below the chart but without Legend keys | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1231 | Show Data Table with Legend KeysShow Data Table below the chart and include Lege | — | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > Chart (contextual) > Gridlines ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1232 | Primary Horizontal Gridlines | — | submenu ▸ | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1233 | Primary Vertical Gridlines | — | submenu ▸ | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > PivotTable (contextual) > PivotTable

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1234 | PivotTable Name | 数据透视表名称 | text box | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > PivotTable (contextual) > Data

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1235 | Refresh All | 全部刷新 | split button | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **LOCAL** | recalculates and refreshes PivotTables |
| 1236 | Change Data Source | 更改数据源 | button | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **LOCAL** | local source range |

### Ribbon > PivotTable (contextual) > Insert Slicer

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1237 | Insert Slicer | 插入切片器 | button | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1238 | Insert Timeline | 插入日程表 | button | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > PivotTable (contextual) > Actions

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1239 | Move PivotTable | 移动数据透视表 | button | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1240 | Show Details | 显示详细信息 | button | few/occasional | contextual tab; only while a table/chart/PivotTable is selected; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > PivotTable (contextual) > PivotTable Style Options

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1241 | Row Headers | 行标题 | checkbox | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1242 | Column Headers | 列标题 | checkbox | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1243 | Banded Rows | 镶边行 | checkbox | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1244 | Banded Columns | 镶边列 | checkbox | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > PivotTable (contextual) > PivotTable Styles

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1245 | Light Green, Pivot Style Medium 7 | 浅绿色, 数据透视表样式 中等 7 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1246 | Light Gray, Pivot Style Medium 8 | 浅灰色, 数据透视表样式 中等 8 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1247 | Light Blue, Pivot Style Medium 9 | 浅蓝色, 数据透视表样式 中等 9 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1248 | Light Orange, Pivot Style Medium 10 | 浅橙色, 数据透视表样式 中等 10 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1249 | Light Gray, Pivot Style Medium 11 | 浅灰色, 数据透视表样式 中等 11 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1250 | Light Yellow, Pivot Style Medium 12 | 浅黄, 数据透视表样式 中等 12 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1251 | Light Blue, Pivot Style Medium 13 | 浅蓝色, 数据透视表样式 中等 13 | option (radio) | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1252 | More PivotTable Styles | 更多数据透视表样式 | dropdown | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > PivotTable (contextual) > Show

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1253 | Field List | 字段列表 | toggle | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1254 | Settings | 设置 | toggle | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1255 | +/- Buttons | +/- 按钮 | toggle | few/occasional | contextual tab; only while a table/chart/PivotTable is selected | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Ribbon > PivotTable (contextual) > Refresh All ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1256 | Refresh All | 全部刷新 | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **LOCAL** | recalculate + refresh PivotTables in this workbook |
| 1257 | Refresh | 刷新 | menu item | many/occasional | contextual tab; only while a table/chart/PivotTable is selected | **LOCAL** | recalculate + refresh PivotTables in this workbook |

### Ribbon > PivotTable (contextual) > More PivotTable Styles ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1258 | PivotTable style gallery (Light / Medium / Dark; from help, the menu did not open in the dump) | — | gallery | few/occasional | style gallery item; one style chosen per table | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### File menu

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1259 | Autosaved online toDocuments | 已联机自动保存到Documents | menu item | few/occasional | File menu, rarely used | **LOCAL** | “Saved on this computer” (or “Not saved…” when storage is refused) |
| 1260 | Autosaved online to Documents | 已联机自动保存到 Documents | menu item | few/occasional | File menu, rarely used | **LOCAL** | “Saved on this computer” |
| 1261 | New | 新建 | submenu ▸ | many/occasional | File menu; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1262 | Open | 打开 | submenu ▸ | many/occasional | File menu; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1263 | Share | 共享 | submenu ▸ | few/occasional | File menu, rarely used | **LOCAL** | Share = save a copy on this computer |
| 1264 | Create a Copy | 创建副本 | submenu ▸ | many/occasional | File menu; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1265 | Export | 导出 | submenu ▸ | few/occasional | File menu, rarely used | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1266 | Print | 打印 | menu item | many/occasional | File menu; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1267 | Rename | 重命名 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1268 | Move File | 移动文件 | menu item | few/occasional | File menu, rarely used; disabled in the test workbook | **REMOVED** | OneDrive folders |
| 1269 | Version History | 版本历史记录 | menu item | few/occasional | File menu, rarely used | **LOCAL** | local version history |
| 1270 | Info | 信息 | submenu ▸ | few/occasional | File menu, rarely used | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1271 | Options | — | submenu ▸ | few/occasional | File menu, rarely used | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### File menu > New ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1272 | Blank workbook | 空白工作簿 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1273 | Browse templates | 浏览模板 | menu item | few/occasional | File menu, rarely used | **LOCAL** | bundled templates on the start page |

### File menu > Open ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1274 | Open files from this device | — | menu item | many/occasional | File menu; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### File menu > Share ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1275 | Share | 共享 | menu item | few/occasional | File menu, rarely used | **LOCAL** | save a copy on this computer |
| 1276 | Copy Link to This Workbook | 复制指向工作簿的链接 | menu item | few/occasional | File menu, rarely used | **REMOVED** | cloud share link |
| 1277 | Embed this workbook | 嵌入此工作簿 | menu item | few/occasional | File menu, rarely used | **REMOVED** | publish to the web |
| 1278 | Manage Access | 管理访问权限 | menu item | few/occasional | File menu, rarely used | **REMOVED** | permissions for other people |

### File menu > Create a Copy ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1279 | Create a copy online | — | menu item | few/occasional | File menu, rarely used | **LOCAL** | Create a copy in your workbooks on this computer |
| 1280 | Download a Copy | — | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1281 | Give Feedback to Microsoft | — | link | few/occasional | File menu, rarely used | **REMOVED** | feedback to Microsoft |

### File menu > Export ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1282 | Download as PDF | 以 PDF 格式下载 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1283 | Download as CSV UTF-8 | 下载为 CSV UTF-8 | menu item | many/occasional | File menu; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1284 | Download as CSV | 下载为 CSV | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1285 | Download as ODS | 以 ODS 格式下载 | menu item | many/occasional | File menu; once per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### File menu > Info ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1286 | LocationOneDriveDocuments | 地址OneDriveDocuments | menu item | few/occasional | File menu, rarely used | **LOCAL** | Location: This computer |
| 1287 | OneDrive | — | menu item | few/occasional | File menu, rarely used | **LOCAL** | This computer |
| 1288 | Documents | — | menu item | few/occasional | File menu, rarely used | **LOCAL** | Excel AI Alt |
| 1289 | Terms of Use | 使用条款 | menu item | few/occasional | File menu, rarely used | **REMOVED** | Microsoft online page |
| 1290 | Third-Party Notices | 第三方通知 | menu item | few/occasional | File menu, rarely used | **LOCAL** | local list of the open-source libraries |
| 1291 | Consumer Health Policy | 消费者健康政策 | menu item | few/occasional | File menu, rarely used | **REMOVED** | Microsoft online page |
| 1292 | Privacy and Cookies | 隐私和 Cookie | menu item | few/occasional | File menu, rarely used | **REMOVED** | Microsoft online page |
| 1293 | Always open view-only | 始终打开为仅查看 | checkbox | few/occasional | File menu, rarely used | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1294 | Open in Desktop | 在桌面版中打开 | menu item | many/occasional | File menu; once per workbook | **REMOVED** | opens the Microsoft desktop app |
| 1295 | Session ID (shown, copyable) | 会话 ID | menu item | few/occasional | File menu, rarely used | **REMOVED** | server session |
| 1296 | Build 16.0.20725.42301 | 内部版本 16.0.20725.42301 | menu item | few/occasional | File menu, rarely used | **LOCAL** | this app's build |

### File menu > Options ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1297 | Regional Settings | — | menu item | few/occasional | File menu, rarely used | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1298 | Reset Changes Pane | — | menu item | few/occasional | File menu, rarely used | **LOCAL** | clears the local change list |

### Formula bar: Function autocomplete

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1299 | Fill Color | — | split button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1300 | Give feedback | — | button | few/occasional | secondary chrome | **REMOVED** | feedback to Microsoft |

### Formula bar: Function argument tip

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1301 | Collapse | — | button | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1302 | Learn more about SUM | — | button | few/occasional | secondary chrome | **REMOVED** | Microsoft online help |

### Formula bar: Formula bar insert function

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1303 | Insert function | — | button | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1304 | close | 关闭 | button | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1305 | SUM | — | list cell | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1306 | AVERAGE | — | list cell | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1307 | COUNT | — | list cell | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1308 | MAX | — | list cell | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1309 | MIN | — | list cell | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1310 | STDEV.S | — | list cell | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1311 | IF | — | list cell | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1312 | SUMIF | — | list cell | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1313 | COUNTIF | — | list cell | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1314 | VLOOKUP | — | list cell | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1315 | Learn more | — | link | few/occasional | secondary chrome | **REMOVED** | Microsoft online help |
| 1316 | Give feedback | — | button | few/occasional | secondary chrome | **REMOVED** | feedback to Microsoft |
| 1317 | Next | — | button | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1318 | Insert with preview | — | button | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Formula bar: Expand formula bar

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1319 | Collapse the formula bar | — | button | few/occasional | secondary chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Formula bar

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1320 | Name Box (shows A1 / range / Chart 1; type a ref + Enter to go) | 名称框 | combobox | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1321 | Name Box ▾ (defined names list) | — | dropdown | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1322 | cancel edit ✕ | — | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1323 | commit edit ✓ | — | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1324 | insert function fx ▾ | — | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1325 | formula input | — | text box | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1326 | Expand / Collapse the formula bar ⌄ | — | toggle | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1327 | Function autocomplete list (name + one-line description + Give feedback) | — | list | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1328 | Argument help card (signature, Description, Example, argument table, Learn more about X, Give feedback, Collapse ^, Close ×) | — | card | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **LOCAL** | signature card from this app's own function list |

### Grid

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1329 | Select All corner (top-left triangle) | — | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1330 | Column headers A, B, C… (click select, drag resize, double-click border autofit) | — | header | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1331 | Row headers 1, 2, 3… | — | header | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1332 | Cell cursor (green border) + fill handle (bottom-right square) | — | handle | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1333 | Table header filter buttons ▾ | — | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1334 | Outline level buttons 1 2 and +/- (when grouped) | — | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1335 | Comment indicator (purple corner) / note indicator (red corner) | — | marker | many/occasional | default-visible; a few uses per workbook | **LOCAL** | purple corner = comment, orange corner = note |
| 1336 | Comment card: author, @mention or comment box, Send ▷, Close × | — | card | many/occasional | default-visible; a few uses per workbook | **LOCAL** | card with your name, text box, Post / Cancel (no @mentions: no other people) |
| 1337 | Chart object: 8 resize handles, drag to move | — | object | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1338 | Table resize handle (bottom-right of table) | — | handle | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Mini toolbar (with context menu): range selection

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1339 | Merge & Center | 合并及居中 | toggle | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1340 | Align Center | 居中 | toggle | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Mini toolbar (with context menu): chart (series)

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1341 | Fill | — | split button | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1342 | Outline | 边框 | split button | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Mini toolbar (with context menu): cell

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1343 | Align ▾ | — | dropdown | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1344 | Number Format ▾ | — | dropdown | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Mini toolbar (with context menu): PivotTable cell

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1345 | Font Name | 字体名称 | combobox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1346 | Font Size | 字号 | combobox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1347 | Bold | 加粗 | toggle | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1348 | Italic | 倾斜 | toggle | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1349 | Fill Color (split) | 填充颜色 黄色 | split button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1350 | Font Color (split) | — | split button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1351 | Format Painter | 格式刷 | toggle | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1352 | Align ▾ | — | dropdown | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1353 | Number Format ▾ | — | dropdown | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Context menu: cell

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1354 | Cut | 剪切 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1355 | Copy | 复制 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1356 | Paste | 粘贴 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1357 | Paste Special | 选择性粘贴 | submenu ▸ | many/frequent | right-click path, every session | **CODE** |  |
| 1358 | Insert | 插入 | submenu ▸ | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1359 | Delete | 删除 | submenu ▸ | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1360 | Clear Contents | 清除内容 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1361 | Filter | 筛选 | submenu ▸ | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1362 | Sort | 排序 | submenu ▸ | many/frequent | right-click path, every session | **CODE** |  |
| 1363 | Format Cells | 设置单元格格式 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1364 | Insert link | 插入链接 | menu item | many/frequent | right-click path, every session | **CODE** |  |
| 1365 | New Comment | 新建批注 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **LOCAL** | kept with a local equivalent (threaded comments with other people) |
| 1366 | New Note | 新建笔记 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1367 | Copy Link | 复制链接 | submenu ▸ | few/occasional | right-click menu, rarely chosen | **LOCAL** | kept with a local equivalent (share links / permissions (server, other people)) |
| 1368 | Show Changes | 显示修订 | menu item | few/occasional | right-click menu, rarely chosen | **LOCAL** | kept with a local equivalent (co-author activity feed (server)) |

### Context menu: row header

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1369 | Cut | 剪切 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1370 | Copy | 复制 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1371 | Paste | 粘贴 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1372 | Paste Special | 选择性粘贴 | submenu ▸ | many/frequent | right-click path, every session | **CODE** |  |
| 1373 | Insert 1 Row Above | 插入 1 上移行 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1374 | Insert 1 Row Below | 插入 1 下移行 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1375 | Delete Row 3 | 删除 行 3 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1376 | Clear Contents | 清除内容 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1377 | Hide Row 3 | 隐藏 行 3 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1378 | Row Height | 行高 | submenu ▸ | many/frequent | right-click path, every session | **CODE** |  |
| 1379 | Format Cells | 设置单元格格式 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1380 | Show Changes | 显示修订 | menu item | few/occasional | right-click menu, rarely chosen | **LOCAL** | kept with a local equivalent (co-author activity feed (server)) |

### Context menu: column header

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1381 | Cut | 剪切 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1382 | Copy | 复制 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1383 | Paste | 粘贴 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1384 | Paste Special | 选择性粘贴 | submenu ▸ | many/frequent | right-click path, every session | **CODE** |  |
| 1385 | Insert 1 Column Left | 插入 1 左移列 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1386 | Insert 1 Column Right | 插入 1 右移列 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1387 | Delete Column B | 删除 列 B | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1388 | Clear Contents | 清除内容 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1389 | Hide Column B | 隐藏 列 B | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1390 | Column Width | 列宽 | submenu ▸ | many/frequent | right-click path, every session | **CODE** |  |
| 1391 | Format Cells | 设置单元格格式 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1392 | Show Changes | 显示修订 | menu item | few/occasional | right-click menu, rarely chosen | **LOCAL** | kept with a local equivalent (co-author activity feed (server)) |

### Context menu: sheet tab

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1393 | Insert | 插入 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1394 | Delete | 删除 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook; disabled in the test workbook | **CODE** |  |
| 1395 | Hide | 隐藏 | menu item | many/frequent | right-click path, every session; disabled in the test workbook | **CODE** |  |
| 1396 | Unhide... | 取消隐藏... | menu item | few/occasional | right-click menu, rarely chosen; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1397 | Duplicate | 复制 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1398 | Copy Sheet | 复制工作表 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1399 | Paste Sheet | 粘贴工作表 | menu item | many/frequent | right-click path, every session; disabled in the test workbook | **CODE** |  |
| 1400 | Rename... | 重命名... | menu item | many/frequent | right-click path, every session | **CODE** |  |
| 1401 | Reorder... | 重新排序... | menu item | few/occasional | right-click menu, rarely chosen; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1402 | Tab Color | 工作表标签颜色 | submenu ▸ | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1403 | Manage Protection | 管理保护 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1404 | Copy Link To This Sheet | 复制指向此工作表的链接 | menu item | few/occasional | right-click menu, rarely chosen | **LOCAL** | kept with a local equivalent (share links / permissions (server, other people)) |
| 1405 | Show Changes | 显示修订 | menu item | few/occasional | right-click menu, rarely chosen | **LOCAL** | kept with a local equivalent (co-author activity feed (server)) |

### Context menu: range selection

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1406 | Cut | 剪切 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1407 | Copy | 复制 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1408 | Paste | 粘贴 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1409 | Paste Special | 选择性粘贴 | submenu ▸ | many/frequent | right-click path, every session | **CODE** |  |
| 1410 | Insert | 插入 | submenu ▸ | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1411 | Delete | 删除 | submenu ▸ | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1412 | Clear Contents | 清除内容 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1413 | Filter | 筛选 | submenu ▸ | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1414 | Sort | 排序 | submenu ▸ | many/frequent | right-click path, every session | **CODE** |  |
| 1415 | Format Cells | 设置单元格格式 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1416 | Insert link | 插入链接 | menu item | many/frequent | right-click path, every session | **CODE** |  |
| 1417 | New Comment | 新建批注 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **LOCAL** | kept with a local equivalent (threaded comments with other people) |
| 1418 | New Note | 新建笔记 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1419 | Copy Link | 复制链接 | submenu ▸ | few/occasional | right-click menu, rarely chosen | **LOCAL** | kept with a local equivalent (share links / permissions (server, other people)) |
| 1420 | Show Changes | 显示修订 | menu item | few/occasional | right-click menu, rarely chosen | **LOCAL** | kept with a local equivalent (co-author activity feed (server)) |

### Context menu: cell > Paste Special ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1421 | Values only | 仅值 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1422 | Formulas only | 仅公式 | menu item | few/occasional | right-click menu, rarely chosen; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1423 | Formatting only | 仅格式设置 | menu item | few/occasional | right-click menu, rarely chosen; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1424 | Link to source | 链接到源 | menu item | few/occasional | right-click menu, rarely chosen; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1425 | Keep Source Column Widths | 保留源列宽度 | menu item | many/frequent | right-click path, every session; disabled in the test workbook | **CODE** |  |
| 1426 | Transpose Rows and Columns | 转置行和列 | menu item | few/occasional | right-click menu, rarely chosen; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Context menu: cell > Filter ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1427 | Cell Value "10" | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1428 | Cell Color | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1429 | Font Color | — | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1430 | Cell Icon | — | menu item | few/occasional | right-click menu, rarely chosen | **AI** | filter / hide |

### Context menu: cell > Sort ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1431 | Smallest to Largest | — | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1432 | Largest to Smallest | — | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1433 | Cell Color On Top | — | menu item | few/occasional | right-click menu, rarely chosen | **AI** | sort / copy |
| 1434 | Font Color On Top | — | menu item | few/occasional | right-click menu, rarely chosen | **AI** | sort / copy |
| 1435 | Formatting Icon On Top | — | menu item | few/occasional | right-click menu, rarely chosen | **AI** | sort / copy |
| 1436 | Custom Sort | 自定义排序 | menu item | many/frequent | right-click path, every session | **CODE** |  |

### Context menu: cell > Copy Link ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1437 | To Range | — | menu item | few/occasional | right-click menu, rarely chosen | **LOCAL** | copies a reference to the range / sheet |
| 1438 | To Sheet | — | menu item | few/occasional | right-click menu, rarely chosen | **LOCAL** | copies a reference to the range / sheet |

### Context menu: row header > Row Height ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1439 | AutoFit | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1440 | Custom | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Context menu: column header > Column Width ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1441 | AutoFit | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1442 | Custom | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Context menu: sheet tab > Tab Color ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1443 | No Color | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1444 | More Colors... | 更多颜色... | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1445 | Eyedropper | 取色器 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1446 | colour swatch grid (70 swatches: 10 theme colours x 6 shades + 10 standard) | — | gallery | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Context menu: table cell

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1447 | Cut | 剪切 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1448 | Copy | 复制 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1449 | Paste | 粘贴 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1450 | Paste Special | 选择性粘贴 | submenu ▸ | many/frequent | right-click path, every session | **CODE** |  |
| 1451 | Insert | 插入 | submenu ▸ | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1452 | Delete | 删除 | submenu ▸ | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1453 | Clear Contents | 清除内容 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1454 | Filter | 筛选 | submenu ▸ | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1455 | Sort | 排序 | submenu ▸ | many/frequent | right-click path, every session | **CODE** |  |
| 1456 | Table | 表格 | submenu ▸ | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1457 | Format Cells | 设置单元格格式 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1458 | Insert link | 插入链接 | menu item | many/frequent | right-click path, every session | **CODE** |  |
| 1459 | New Comment | 新建批注 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **LOCAL** | kept with a local equivalent (threaded comments with other people) |
| 1460 | New Note | 新建笔记 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1461 | Copy Link | 复制链接 | submenu ▸ | few/occasional | right-click menu, rarely chosen | **LOCAL** | kept with a local equivalent (share links / permissions (server, other people)) |
| 1462 | Show Changes | 显示修订 | menu item | few/occasional | right-click menu, rarely chosen | **LOCAL** | kept with a local equivalent (co-author activity feed (server)) |

### Context menu: table cell > Insert ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1463 | 1 Table Row Above | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1464 | 1 Table Column Left | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Context menu: table cell > Delete ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1465 | Table Row 3 | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1466 | Table Column B | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Context menu: table cell > Table ▸

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1467 | Convert To Range | 转换为区域 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1468 | Total Row | 总计行 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1469 | Alt Text... | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Context menu: chart (series)

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1470 | Format | 格式 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1471 | Delete | 删除 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1472 | Add Data Labels | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1473 | Add Error Bars | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1474 | Add Trendline | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Context menu: PivotTable row label

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1475 | Copy | 复制 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1476 | Refresh | 刷新 | menu item | few/occasional | right-click menu, rarely chosen | **LOCAL** | kept with a local equivalent (external data / cloud services) |
| 1477 | Delete PivotTable | 删除数据透视表 | menu item | many/frequent | right-click path, every session | **CODE** |  |
| 1478 | Sort | 排序 | submenu ▸ | many/frequent | right-click path, every session | **CODE** |  |
| 1479 | Filter | 筛选 | submenu ▸ | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1480 | Subtotal "Item" | 小计“Item” | submenu ▸ | few/occasional | right-click menu, rarely chosen | **AI** | insertRows + formulas |
| 1481 | Repeat item labels | 重复项目标签 | menu item | few/occasional | right-click menu, rarely chosen | **AI** | setCells |
| 1482 | Blank line after each item | 在每个项目后插入空行 | menu item | few/occasional | right-click menu, rarely chosen | **AI** | insertRows |
| 1483 | Remove "Item" | 删除“Item” | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1484 | Show Settings | 显示设置 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1485 | Show Field List | 显示字段列表 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Context menu: PivotTable value

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1486 | Copy | 复制 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1487 | Format Cells | 设置单元格格式 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1488 | Refresh | 刷新 | menu item | few/occasional | right-click menu, rarely chosen | **LOCAL** | kept with a local equivalent (external data / cloud services) |
| 1489 | Delete PivotTable | 删除数据透视表 | menu item | many/frequent | right-click path, every session | **CODE** |  |
| 1490 | Sort | 排序 | submenu ▸ | many/frequent | right-click path, every session | **CODE** |  |
| 1491 | Remove "Sum of Qty" | — | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1492 | Summarize Values By | — | submenu ▸ | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1493 | Show Values As | — | submenu ▸ | few/occasional | right-click menu, rarely chosen | **AI** | helper column with formulas (setCells/fillFormula) |
| 1494 | Show Settings | 显示设置 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1495 | Show Field List | 显示字段列表 | menu item | few/occasional | right-click menu, rarely chosen | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Format Cells > Number

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1496 | Back | 关闭 | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1497 | Number | 数字 | tab | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1498 | Alignment | 对齐方式 | tab | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1499 | Font | 字体 | tab | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1500 | Border | 边框 | tab | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1501 | Choose Category: General | 选择类别: 常规 | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1502 | Help Improve Formatting | 帮助改进格式设置 | button | many/occasional | inside a dialog/pane | **REMOVED** | feedback to Microsoft |

### Pane: Format Cells > Alignment

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1503 | Indent: 0 | — | spin box | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1504 | Increase Indent | 增加缩进 | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1505 | Decrease Indent | 减少缩进 | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1506 | Vertical Alignment: Bottom | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1507 | Wrap Text | 自动换行 | toggle | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1508 | Merge & Center | 合并及居中 | dropdown | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook; disabled in the test workbook | **CODE** |  |
| 1509 | Merge & Center | 合并及居中 | toggle | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook; disabled in the test workbook | **CODE** |  |
| 1510 | Show More Options | — | dropdown | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1511 | Orientation (degrees): 0 | — | spin box | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1512 | Vertical by Letter | 垂直(按字母) | toggle | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1513 | Horizontal Alignment buttons (Left / Center / Right; seen on screen, labels shared with ribbon) | — | button group | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Format Cells > Font

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1514 | Choose Font | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1515 | Font Size | 字号 | combobox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1516 | Font Size | 字号 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1517 | Grow Font | 增大字体 | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1518 | Shrink Font | 缩小字体 | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1519 | Font Color Red | 字体颜色 红色 | dropdown | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1520 | Font Color Red | 字体颜色 红色 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1521 | Show More Options | — | dropdown | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1522 | Superscript | — | toggle | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1523 | Subscript | — | toggle | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Format Cells > Border

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1524 | No Border | 无框线 | option (radio) | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1525 | Bottom Border | 下框线 | option (radio) | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1526 | Top Border | 上框线 | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1527 | Left Border | 左框线 | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1528 | Right Border | 右框线 | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1529 | All Borders | 所有框线 | option (radio) | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1530 | Outside Borders | 外侧框线 | option (radio) | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1531 | Thick Outside Borders | 粗外侧框线 | option (radio) | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1532 | Bottom Double Border | 双下边框 | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1533 | Thick Bottom Border | 粗下边框 | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1534 | Top and Bottom Border | 上下边框 | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1535 | Top and Thick Bottom Border | 上框线和粗下框线 | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1536 | Top and Double Bottom Border | 上框线和双下框线 | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1537 | Inside Borders | 内部框线 | option (radio) | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1538 | Inside Horizontal Border | 内部横框线 | option (radio) | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1539 | Inside Vertical Border | 内部竖框线 | option (radio) | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1540 | Draw Border | 绘制边框 | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1541 | Draw Border Grid | 绘制边框网格 | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1542 | Erase Border | 擦除边框 | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1543 | Border Color | 边框颜色 | dropdown | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1544 | Solid Line | — | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1545 | Dashed Line | — | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1546 | Dotted Line | — | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1547 | Medium Line | — | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1548 | Thick Line | — | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1549 | Double Line | — | option (radio) | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Format Cells > Number category list

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1550 | General | 常规 | list option | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1551 | Number | 数字 | list option | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1552 | Currency | 货币[0] | list option | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1553 | Accounting | 会计专用 | list option | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1554 | Date | — | list option | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1555 | Time | — | list option | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1556 | Percentage | 百分比 | list option | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1557 | Fraction | — | list option | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1558 | Scientific | — | list option | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1559 | Text | 文本 | list option | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1560 | Special | — | list option | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1561 | Custom | — | list option | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Format Cells > Number > Number

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1562 | Number | 数字 | combobox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1563 | Decimal places: 2 | — | spin box | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1564 | Increase value by 1 | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1565 | Decrease value by 1 | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1566 | Use thousands separator | — | checkbox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1567 | -1234.10 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1568 | *1234.10 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1569 | (1234.10) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1570 | *(1234.10) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Format Cells > Number > Currency

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1571 | Currency | 货币[0] | combobox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1572 | Symbol: $ | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1573 | -$1,234.10 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1574 | *$1,234.10 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1575 | ($1,234.10) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1576 | *($1,234.10) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Format Cells > Number > Date

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1577 | Date | — | combobox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1578 | *3/14/2012 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1579 | *Wednesday, March 14, 2012 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1580 | 2012-03-14 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1581 | 3/14 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1582 | 3/14/12 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1583 | 03/14/12 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1584 | 14-Mar | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1585 | 14-Mar-12 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1586 | Mar-12 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1587 | March-12 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1588 | March 14, 2012 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1589 | 3/14/12 1:30 PM | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1590 | 3/14/12 13:30 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1591 | M | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1592 | M-12 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1593 | 3/14/2012 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1594 | 14-Mar-2012 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1595 | Locale (location): English (United States) | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1596 | Learn More | — | link | many/occasional | inside a dialog/pane | **REMOVED** | Microsoft online help |

### Pane: Format Cells > Number > Time

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1597 | Time | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1598 | *1:30:55 PM | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1599 | 13:30 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1600 | 1:30 PM | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1601 | 13:30:55 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1602 | 1:30:55 PM | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1603 | 30:55.2 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1604 | 37:30:55 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Format Cells > Number > Percentage

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1605 | Percentage | 百分比 | combobox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1606 | Decimal places: 2 | — | spin box | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1607 | Increase value by 1 | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1608 | Decrease value by 1 | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Format Cells > Number > Fraction

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1609 | Fraction | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1610 | Up to one digit (1/4) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1611 | Up to two digits (21/25) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1612 | Up to three digits (312/943) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1613 | As halves (1/2) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1614 | As quarters (2/4) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1615 | As eighths (4/8) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1616 | As sixteenths (8/16) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1617 | As tenths (3/10) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1618 | As hundredths (30/100) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Format Cells > Number > Scientific

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1619 | Scientific | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1620 | Decimal places: 2 | — | spin box | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1621 | Increase value by 1 | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1622 | Decrease value by 1 | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Format Cells > Number > Special

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1623 | Special | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1624 | ZIP Code | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1625 | ZIP Code + 4 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1626 | Phone Number | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1627 | Social Security Number | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1628 | Locale (location): English (United States) | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1629 | Learn More | — | link | many/occasional | inside a dialog/pane | **REMOVED** | Microsoft online help |

### Pane: Format Cells > Number > Custom

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1630 | Custom | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1631 | Delete | 删除 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook; disabled in the test workbook | **CODE** |  |
| 1632 | General | 常规 | list cell | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1633 | 0 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1634 | 0.00 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1635 | #,##0 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1636 | #,##0.00 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1637 | #,##0_);(#,##0) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1638 | #,##0_);[Red](#,##0) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1639 | #,##0.00_);(#,##0.00) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1640 | #,##0.00_);[Red](#,##0.00) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1641 | $#,##0_);($#,##0) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1642 | $#,##0_);[Red]($#,##0) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1643 | $#,##0.00_);($#,##0.00) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1644 | $#,##0.00_);[Red]($#,##0.00) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1645 | 0% | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1646 | 0.00% | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1647 | 0.00E+00 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1648 | ##0.0E+0 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1649 | # ?/? | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1650 | # ??/?? | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1651 | m/d/yyyy | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1652 | d-mmm-yy | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1653 | d-mmm | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1654 | mmm-yy | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1655 | h:mm AM/PM | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1656 | h:mm:ss AM/PM | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1657 | h:mm | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1658 | h:mm:ss | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1659 | m/d/yyyy h:mm | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1660 | mm:ss | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1661 | mm:ss.0 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1662 | @ | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1663 | [h]:mm:ss | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1664 | _($* #,##0_);_($* (#,##0);_($* "-"_);_(@_) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1665 | _(* #,##0_);_(* (#,##0);_(* "-"_);_(@_) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1666 | _($* #,##0.00_);_($* (#,##0.00);_($* "-"??_);_(@_) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1667 | _(* #,##0.00_);_(* (#,##0.00);_(* "-"??_);_(@_) | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1668 | $#,##0.00 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1669 | [$-x-systime]h:mm:ss AM/PM | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1670 | 00000 | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Format Cells (landing)

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1671 | Number card (Format numbers as currency, date etc.) | — | card | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1672 | Alignment card (Align and rotate Text) | — | card | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1673 | Font card (Font styles, weights, colors and sizes) | — | card | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1674 | Border card (Format Cell border styles) | — | card | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1675 | Close (×) | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: All Sheets menu

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1676 | Sheet1 | — | menu item | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Customize Status Bar

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1677 | Average: 5.06875Average of selected cells | 平均值: 5.06875Average of selected cells | checkbox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1678 | Count: 8Number of selected cells that contain text or numerical values | — | checkbox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1679 | Numerical Count: 8Number of selected cells that contain numerical values | — | checkbox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1680 | Min: 0.8Minimum value in selection | 最小值: 0.8Minimum value in selection | checkbox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1681 | Max: 12Maximum value in selection | 最大值: 12Maximum value in selection | checkbox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1682 | Sum: 40.55Sum of selected cells | 求和: 40.55Sum of selected cells | checkbox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Row Height dialog

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1683 | Row Height | 行高 | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1684 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1685 | Value | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1686 | Value: on | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1687 | This value represents the height measurement in points. | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1688 | OK | 确定 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1689 | Cancel | 取消 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Column Width dialog

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1690 | Column Width | 列宽 | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1691 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1692 | Value | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1693 | Value: on | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1694 | This value represents the number of characters that can be displayed in a cell t | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1695 | OK | 确定 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1696 | Cancel | 取消 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: More Border Styles

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1697 | Back | 关闭 | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1698 | Number | 数字 | tab | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1699 | Alignment | 对齐方式 | tab | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1700 | Font | 字体 | tab | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1701 | Border | 边框 | tab | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1702 | No Border | 无框线 | option (radio) | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1703 | Bottom Border | 下框线 | option (radio) | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1704 | Top Border | 上框线 | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1705 | Left Border | 左框线 | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1706 | Right Border | 右框线 | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1707 | All Borders | 所有框线 | option (radio) | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1708 | Outside Borders | 外侧框线 | option (radio) | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1709 | Thick Outside Borders | 粗外侧框线 | option (radio) | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1710 | Bottom Double Border | 双下边框 | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1711 | Thick Bottom Border | 粗下边框 | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1712 | Top and Bottom Border | 上下边框 | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1713 | Top and Thick Bottom Border | 上框线和粗下框线 | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1714 | Top and Double Bottom Border | 上框线和双下框线 | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1715 | Inside Borders | 内部框线 | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1716 | Inside Horizontal Border | 内部横框线 | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1717 | Inside Vertical Border | 内部竖框线 | option (radio) | few/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1718 | Draw Border | 绘制边框 | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1719 | Draw Border Grid | 绘制边框网格 | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1720 | Erase Border | 擦除边框 | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1721 | Border Color | 边框颜色 | dropdown | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1722 | Solid Line | — | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1723 | Dashed Line | — | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1724 | Dotted Line | — | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1725 | Medium Line | — | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1726 | Thick Line | — | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1727 | Double Line | — | option (radio) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1728 | Help Improve Formatting | 帮助改进格式设置 | button | few/occasional | inside a dialog/pane | **REMOVED** | feedback to Microsoft |
| 1729 | Conditional Formatting | 条件格式 | tab | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1730 | All formatting options | — | tab | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: More Accounting Formats

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1731 | Back | 关闭 | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1732 | Number | 数字 | tab | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1733 | Alignment | 对齐方式 | tab | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1734 | Font | 字体 | tab | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1735 | Border | 边框 | tab | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1736 | Symbol: $ | — | combobox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1737 | Decimal places: 2 | — | spin box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1738 | Increase value by 1 | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1739 | Decrease value by 1 | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1740 | Help Improve Formatting | 帮助改进格式设置 | button | few/occasional | inside a dialog/pane | **REMOVED** | feedback to Microsoft |
| 1741 | Conditional Formatting | 条件格式 | tab | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1742 | All formatting options | — | tab | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Fill More Colors

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1743 | Custom Colors | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1744 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1745 | Hex | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1746 | Red | 红色 | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1747 | Green | 绿色 | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1748 | Blue | 蓝色 | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1749 | OK | 确定 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1750 | Cancel | 取消 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1751 | Fill Color | 填充颜色 黄色 | split button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Dialog/pane: Custom Sort dialog

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1752 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1753 | Add Level | — | menu item | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1754 | Delete Level | — | menu item | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1755 | Copy Level | — | menu item | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1756 | Move Up | — | menu item | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1757 | Move Down | — | menu item | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1758 | Options | — | submenu ▸ | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1759 | My data has headers | — | checkbox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1760 | My data has headers: Sort On | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1761 | My data has headers: Order | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1762 | OK | 确定 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1763 | Cancel | 取消 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Find pane

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1764 | Find | 查找 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1765 | Replace | 替换 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1766 | Go to | 转至 | menu item | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1767 | Find and Replace | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1768 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1769 | Find | 查找 | tab | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1770 | Replace | 替换 | tab | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1771 | Find | 查找 | text box | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1772 | Wildcards can expand search. For example, "sm?th" finds "smith".Learn more about | — | link | many/occasional | inside a dialog/pane | **LOCAL** | kept with a local equivalent (Microsoft online service / legal pages) |
| 1773 | Search options | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1774 | Find next | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1775 | Find all | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: AutoSum More Functions (Insert Function)

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1776 | Insert function | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1777 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1778 | SUM | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1779 | AVERAGE | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1780 | COUNT | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1781 | MAX | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1782 | MIN | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1783 | STDEV.S | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1784 | IF | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1785 | SUMIF | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1786 | COUNTIF | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1787 | VLOOKUP | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1788 | Learn more | — | link | many/occasional | inside a dialog/pane | **REMOVED** | Microsoft online help |
| 1789 | Give feedback | — | button | many/occasional | inside a dialog/pane | **REMOVED** | feedback to Microsoft |
| 1790 | Next | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1791 | Insert with preview | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Replace

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1792 | Find and Replace | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1793 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1794 | Find | 查找 | tab | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1795 | Replace | 替换 | tab | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1796 | Find | 查找 | text box | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1797 | Wildcards can expand search. For example, "sm?th" finds "smith".Learn more about | — | link | many/occasional | inside a dialog/pane | **LOCAL** | kept with a local equivalent (Microsoft online service / legal pages) |
| 1798 | Replace with | — | text box | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1799 | Search options | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1800 | Find next | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1801 | Find all | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1802 | Replace | 替换 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1803 | Replace all | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Go to

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1804 | Go To | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1805 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1806 | Range: | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1807 | Sheet: Sheet1 | — | combobox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1808 | OK | 确定 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1809 | Cancel | 取消 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Font Name list

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1810 | Most Recently Used | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1811 | Theme font Calibri Light Headings (Shift+Enter for more info) | — | submenu ▸ | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1812 | Theme font | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1813 | Theme font Calibri Body (Shift+Enter for more info) | — | submenu ▸ | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1814 | Body | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1815 | Office Fonts | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Font Size list

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1816 | 8 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1817 | 9 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1818 | 10 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1819 | 11 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1820 | 12 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1821 | 14 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1822 | 16 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1823 | 18 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1824 | 20 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1825 | 24 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1826 | 26 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1827 | 28 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1828 | 36 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1829 | 48 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1830 | 72 | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Data Validation dialog

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1831 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1832 | Settings | 设置 | tab | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1833 | Input Message | — | tab | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1834 | Error Alert | — | tab | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1835 | Allow: Any value | — | combobox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1836 | Data: Between | 数据: Between | combobox | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1837 | Data: on | 数据: on | text box | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1838 | Clear All | 全部清除 | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1839 | Apply | 应用 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1840 | Cancel | 取消 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Remove Duplicates dialog

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1841 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1842 | on | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1843 | Select all columns: on | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1844 | My data has headers: on | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1845 | Item: on | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1846 | Qty: on | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1847 | Price: on | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1848 | Apply | 应用 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1849 | Cancel | 取消 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Split Text to Columns pane

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1850 | Tab Selected | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1851 | Semicolon UnSelected | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1852 | Comma UnSelected | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1853 | Space UnSelected | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1854 | Custom UnSelected | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1855 | Custom Value | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1856 | Apply | 应用 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Insert Function dialog

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1857 | Insert function | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1858 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1859 | SUM | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1860 | AVERAGE | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1861 | COUNT | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1862 | MAX | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1863 | MIN | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1864 | STDEV.S | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1865 | IF | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1866 | SUMIF | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1867 | COUNTIF | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1868 | VLOOKUP | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1869 | Learn more | — | link | many/occasional | inside a dialog/pane | **REMOVED** | Microsoft online help |
| 1870 | Give feedback | — | button | many/occasional | inside a dialog/pane | **REMOVED** | feedback to Microsoft |
| 1871 | Next | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1872 | Insert with preview | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Show Comments pane

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1873 | New comment | — | button | few/occasional | inside a dialog/pane | **LOCAL** | comments pane (notes-to-self) |

### Dialog/pane: Accessibility pane

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1874 | Accessibility | 辅助功能 | tab | few/occasional | inside a dialog/pane | **LOCAL** | local accessibility checker |
| 1875 | Recheck | — | button | few/occasional | inside a dialog/pane | **LOCAL** | local accessibility checker |
| 1876 | Missing Alt Text - 0 issues | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **LOCAL** | local accessibility checker |
| 1877 | No Header Row Specified - 0 issues | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **LOCAL** | local accessibility checker |
| 1878 | Merged Cells - 0 issues | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **LOCAL** | local accessibility checker |
| 1879 | Unclear Hyperlink Text - 0 issues | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **LOCAL** | local accessibility checker |
| 1880 | Default Sheet Names - 0 issues | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **LOCAL** | local accessibility checker |
| 1881 | Hard-to-read Text Contrast - 0 issues | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **LOCAL** | local accessibility checker |
| 1882 | Exclusive use of color - 0 issues | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **LOCAL** | local accessibility checker |

### Dialog/pane: Workbook Statistics

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1883 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1884 | OK | 确定 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Keyboard Shortcuts (Help tab)

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1885 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1886 | clear | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1887 | All shortcuts | — | combobox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1888 | Show Overrides | — | toggle | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1889 | Copilot context button action | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **LOCAL** | Ask Claude (⌘⇧Y) in Claude's slot |
| 1890 | Convert the auto-detected range to data types | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **REMOVED** | data types are an online service |
| 1891 | Open context menu | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1892 | Open shortcuts dialog | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1893 | Read column header | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1894 | Read row header | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1895 | Read column from active cell | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1896 | Read column until active cell | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1897 | Read row from active cell | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1898 | Read row until active cell | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1899 | Display or hide Key Tips | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1900 | Move to the Tell me box | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1901 | Open the file in the Excel app | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **REMOVED** | opens the Microsoft desktop app |
| 1902 | Open the View tab | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1903 | Open the Review tab | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1904 | Open the Data tab | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1905 | Open the Insert tab | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1906 | Open the Home tab | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1907 | Open the File tab | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1908 | Toggle use of tab key for Code Editor focus | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1909 | Move to the previous cell or command | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1910 | Move between the cells, sheet tabs, status bar, list of services, and the ribbon | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1911 | Cycle through absolute and relative references in a formula | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1912 | Complete cell entry and select the cell below | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1913 | Cancel cell entry | — | shortcut row (action + keys) | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1914 | Toggle Checkbox | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1915 | Edit selected cell | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1916 | Calculate workbook | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1917 | Clear selected cell | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1918 | Fill the selected range with the current entry | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1919 | Complete cell entry and select the cell above | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1920 | Insert Function | 插入函数 | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1921 | Insight | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1922 | Increase font size | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1923 | Decrease font size | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1924 | Full calculate | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1925 | Refresh | 刷新 | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **LOCAL** | local refresh |
| 1926 | Refresh All | 全部刷新 | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **LOCAL** | local refresh |
| 1927 | Open Name Manager Pane | — | shortcut row (action + keys) | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1928 | Apply Auto Sum | — | shortcut row (action + keys) | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1929 | Learn more | — | link | few/occasional | inside a dialog/pane | **REMOVED** | Microsoft online help |

### Dialog/pane: Function List

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1930 | Insert function | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1931 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1932 | SUM | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1933 | AVERAGE | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1934 | COUNT | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1935 | MAX | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1936 | MIN | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1937 | STDEV.S | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1938 | IF | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1939 | SUMIF | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1940 | COUNTIF | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1941 | VLOOKUP | — | list cell | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1942 | Learn more | — | link | many/occasional | inside a dialog/pane | **REMOVED** | Microsoft online help |
| 1943 | Give feedback | — | button | many/occasional | inside a dialog/pane | **REMOVED** | feedback to Microsoft |
| 1944 | Next | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1945 | Insert with preview | — | button | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Feedback

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1946 | Give a compliment | — | button | few/occasional | inside a dialog/pane | **REMOVED** | needs Microsoft's servers or other people: Microsoft online service / legal pages |
| 1947 | Report a problem | — | button | few/occasional | inside a dialog/pane | **REMOVED** | needs Microsoft's servers or other people: Microsoft online service / legal pages |
| 1948 | Make a suggestion | — | button | few/occasional | inside a dialog/pane | **REMOVED** | needs Microsoft's servers or other people: Microsoft online service / legal pages |

### Dialog/pane: Queries & Connections pane

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1949 | Queries | — | tab | few/occasional | inside a dialog/pane | **REMOVED** | external data connections |
| 1950 | Connections | — | tab | few/occasional | inside a dialog/pane | **REMOVED** | external data connections |
| 1951 | Give Feedback | — | button | few/occasional | inside a dialog/pane | **REMOVED** | feedback to Microsoft |
| 1952 | Conditional Formatting | 条件格式 | tab | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **LOCAL** | kept with a local equivalent (external data / cloud services) |
| 1953 | Queries and Connections | — | tab | few/occasional | inside a dialog/pane | **REMOVED** | external data connections |

### Dialog/pane: Workbook Links pane

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1954 | Learn more about linking to an external workbook | — | button | few/occasional | inside a dialog/pane | **REMOVED** | Microsoft online help |
| 1955 | Workbook Links | — | tab | few/occasional | inside a dialog/pane | **LOCAL** | pane title |

### Dialog/pane: Create Table dialog

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1956 | Create Table | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1957 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1958 | My table has headers | — | checkbox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1959 | OK | 确定 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Table filter dropdown (number column)

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1960 | Sort Smallest to Largest | — | checkbox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1961 | Sort Largest to Smallest | — | checkbox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1962 | Sort By Color | — | checkbox | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1963 | Custom Sort | 自定义排序 | menu item | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1964 | Sheet View | 工作表视图 | submenu ▸ | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1965 | Clear Filter from 'Qty' | — | menu item | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1966 | Filter By Color | — | checkbox | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1967 | Number Filters | — | submenu ▸ | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1968 | Type words to search for | — | search box | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1969 | Select All | — | checkbox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1970 | 4 | — | checkbox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1971 | 7 | — | checkbox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1972 | 10 | — | checkbox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1973 | 12 | — | checkbox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1974 | Apply | 应用 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Table filter dropdown (text column)

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1975 | Sort A to Z | — | checkbox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1976 | Sort Z to A | — | checkbox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1977 | Sort By Color | — | checkbox | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1978 | Custom Sort | 自定义排序 | menu item | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1979 | Sheet View | 工作表视图 | submenu ▸ | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1980 | Clear Filter from 'Item' | — | menu item | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1981 | Filter By Color | — | checkbox | many/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1982 | Text Filters | — | submenu ▸ | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1983 | Type words to search for | — | search box | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1984 | Select All | — | checkbox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 1985 | Apple | — | checkbox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1986 | Fig | — | checkbox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1987 | Kiwi | — | checkbox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1988 | Pear | — | checkbox | many/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1989 | Apply | 应用 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Table Alt Text

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1990 | Alternative Text | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1991 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1992 | Title | 标题 | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1993 | Description | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1994 | OK | 确定 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1995 | Cancel | 取消 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Table Resize

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 1996 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1997 | Select the new data range for your table: A1:D5 | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1998 | You can select cells directly on the grid | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 1999 | OK | 确定 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2000 | Cancel | 取消 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Regional Settings dialog

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2001 | Change regional format settings | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2002 | close | 关闭 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2003 | Select your preferred regional format for Excel for the web: English (United States) | — | combobox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2004 | Learn more | — | link | few/occasional | inside a dialog/pane | **REMOVED** | Microsoft online help |
| 2005 | Change | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2006 | Cancel | 取消 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Name Manager pane

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2007 | New | 新建 | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2008 | clear | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2009 | Help Improve Name Manager | — | button | few/occasional | inside a dialog/pane | **REMOVED** | feedback to Microsoft |

### Dialog/pane: Create PivotTable

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2010 | Choose where you want the PivotTable report to be placed: New Worksheet | 选择放置数据透视表的位置: 新建工作表 | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2011 | New Worksheet: Existing Worksheet | 新建工作表: 现有工作表 | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2012 | OK | 确定 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2013 | Cancel | 取消 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Dialog/pane: Move PivotTable

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2014 | Choose where you want the PivotTable report to be placed: New Worksheet | 选择放置数据透视表的位置: 新建工作表 | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2015 | New Worksheet: Existing Worksheet | 新建工作表: 现有工作表 | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2016 | Location: 'Sheet2'!$A$3 | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2017 | OK | 确定 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2018 | Cancel | 取消 | button | many/occasional | dialog chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Chart > Data

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2019 | Data | 数据 | tab | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2020 | Format | 格式 | tab | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2021 | Source | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2022 | =A1:B5 | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2023 | More Options | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2024 | Setup | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2025 | Move Down =B1 | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2026 | Move Up =B1 | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2027 | Remove Field =B1 | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2028 | =B1 | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2029 | Add Field | — | dropdown | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2030 | Move Down Apple | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2031 | Move Up Apple | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2032 | Remove Field Apple | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2033 | Apple | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2034 | Move Down Pear | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2035 | Move Up Pear | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2036 | Remove Field Pear | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2037 | Pear | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2038 | Move Down Fig | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2039 | Move Up Fig | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2040 | Remove Field Fig | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2041 | Fig | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2042 | Move Down Kiwi | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2043 | Move Up Kiwi | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2044 | Remove Field Kiwi | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2045 | Kiwi | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2046 | Help Improve Charting | — | button | few/occasional | inside a dialog/pane | **REMOVED** | feedback to Microsoft |

### Pane: Chart > Format

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2047 | Data | 数据 | tab | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2048 | Format | 格式 | tab | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2049 | Chart Title | 图表标题 | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2050 | Chart Title Add/Remove Chart Element | — | switch | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2051 | Legend | 图例项 | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2052 | Legend Add/Remove Chart Element | — | switch | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2053 | Horizontal Axis | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2054 | Vertical Axis | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2055 | Series "Apple" | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2056 | Series "Pear" | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2057 | Series "Fig" | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2058 | Series "Kiwi" | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2059 | Data Table | 数据表 | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2060 | Data Table Add/Remove Chart Element | — | switch | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2061 | Help Improve Charting | — | button | few/occasional | inside a dialog/pane | **REMOVED** | feedback to Microsoft |
| 2062 | Position | — | combobox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2063 | Position: Overlay | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2064 | Font Name | 字体名称 | combobox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2065 | Font Name | 字体名称 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2066 | Font Size | 字号 | combobox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2067 | Font Size | 字号 | button | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2068 | Font Bold | — | toggle | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2069 | Font Italic | — | toggle | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2070 | Font Underline | — | toggle | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2071 | Font Color | — | dropdown | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2072 | Fill | — | dropdown | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2073 | Outline | 边框 | dropdown | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2074 | Series Name | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2075 | Data Labels | 数据标签 | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2076 | Data Labels Add/Remove Chart Element | — | switch | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2077 | Vertical Error Bar | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2078 | Vertical Error Bar Add/Remove Chart Element | — | switch | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2079 | Trendline 1 | — | button | few/occasional | inside a dialog/pane; disabled in the test workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2080 | Trendline 1 Add/Remove Chart Element | — | switch | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2081 | Horizontal Axis section (axis options, number format, font, line; from help, unverified) | — | section | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2082 | Vertical Axis section (min/max bounds, units, display units, log scale, number format; from help, unverified) | — | section | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: PivotTable Fields

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2083 | PivotTable Fields (title) + More Options … + Close | — | pane chrome | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2084 | Tools ▾ (field list layout) | — | dropdown | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2085 | Type field name to search for | — | search box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2086 | field checkboxes (one per source column) | — | checkbox list | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2087 | field ▾ menu per field | — | dropdown | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2088 | Filters area | — | drop zone | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2089 | Rows area | — | drop zone | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2090 | Columns area | — | drop zone | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2091 | Values area (Sum of …) | — | drop zone | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2092 | Resize handle | — | drag handle | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Comments

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2093 | Comments pane: Comments, Close, New comment | — | pane | few/occasional | inside a dialog/pane | **LOCAL** | comments are notes-to-self kept with the workbook |

### Pane: Catch up

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2094 | Activities for you + Show Changes | — | pane | few/occasional | inside a dialog/pane | **REMOVED** | needs Microsoft's servers or other people: co-author activity feed (server) |

### Pane: Navigation

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2095 | Navigation: search 'Search for tables, charts, and more...', sheet tree (Sheet1 ▾ > tables, charts) | 导航: search 'Search for tables, charts, and more...', sheet tree (Sheet1 ▾ > tables, charts) | pane | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Performance

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2096 | Workbook Performance (More Options, Close; 'no issues' text) | — | pane | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Manage Protection

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2097 | Manage Protection (More Options, Close; Protect sheet / ranges toggles - from help) | 管理保护 | pane | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Spelling

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2098 | Spelling (Close; suggestions list, Change, Ignore - from help) | 拼写 | pane | few/occasional | inside a dialog/pane | **LOCAL** | kept with a local equivalent (proofing service) |

### Pane: Accessibility

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2099 | Accessibility Assistant: Recheck, Errors, Warnings | — | pane | few/occasional | inside a dialog/pane | **LOCAL** | local accessibility checker |

### Pane: Help

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2100 | Help pane (More Options, Close; online help) | — | pane | few/occasional | inside a dialog/pane | **LOCAL** | local help pane + Ask Claude |

### Pane: Contact Support

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2101 | Contact Support (online form) | 联系支持人员 | pane | few/occasional | inside a dialog/pane | **REMOVED** | needs Microsoft's servers or other people: Microsoft online service / legal pages |

### Pane: Feedback

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2102 | Give Feedback to Microsoft: Give a compliment / Report a problem / Make a suggestion | — | pane | few/occasional | inside a dialog/pane | **REMOVED** | needs Microsoft's servers or other people: Microsoft online service / legal pages |

### Pane: Recommended Charts

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2103 | Recommended Charts (needs data; 'Try an Example') | 建议的图表 | pane | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Pane: Name Manager

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2104 | Name Manager: New, clear, Help Improve Name Manager, More Options, Close | 名称管理器: New, clear, Help Improve Name Manager, More Options, Close | pane | few/occasional | inside a dialog/pane | **LOCAL** | Name Manager pane |

### Pane: Queries & Connections

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2105 | Queries and Connections: Queries / Connections tabs, 0 queries, Give Feedback | — | pane | few/occasional | inside a dialog/pane | **REMOVED** | needs Microsoft's servers or other people: external data / cloud services |

### Pane: Workbook Links

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2106 | Workbook Links (Learn more) | — | pane | few/occasional | inside a dialog/pane | **LOCAL** | local list of links to other workbooks |

### Pane: Settings

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2107 | Settings: Accessibility > Update accessibility preferences, Close pane | 设置: Accessibility > Update accessibility preferences, Close pane | pane | few/occasional | inside a dialog/pane | **LOCAL** | local Settings pane (theme, language, your name, regional settings) |

### Pane rail

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2108 | Side-pane switcher tabs (one tab per open pane: Conditional Formatting, Queries and Connections, Name Manager...) | — | pane | few/occasional | inside a dialog/pane | **LOCAL** | kept with a local equivalent (external data / cloud services) |

### Page Setup (print preview view)

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2109 | Back to workbook | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2110 | Print | 打印 | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2111 | Select printer options | — | combobox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2112 | Page setup | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2113 | Print | 打印 | combobox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2114 | Print: Ignore print area | 打印: Ignore print area | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2115 | Paper size | — | combobox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2116 | Orientation | 方向 | combobox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2117 | Page margins | — | combobox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2118 | Scaling | — | combobox | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2119 | Format options | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2120 | Scaling: Gridlines | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2121 | Gridlines: Row and column headings | 网格线: Row and column headings | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2122 | Row and column headings: Black and white | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2123 | Black and white: Center on pageHorizontally | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2124 | Horizontally: Center on pageVertically | — | text box | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2125 | Pages(Print total: 1) | — | button | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Page Setup (print preview view) > Select printer options list

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2126 | My local printer Printers installed on this device. | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2127 | Export as PDF | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Page Setup (print preview view) > Print list

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2128 | Active sheet | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2129 | Entire workbook | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2130 | Current selection | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Page Setup (print preview view) > Paper size list

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2131 | Letter (8.5"x11") | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2132 | Legal (8.5"x14") | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2133 | Statement | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2134 | Executive (7.25"x10.5") | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2135 | A3 (11.69"x16.54") | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2136 | A4 (8.27"x11.69") | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2137 | A5 (5.83"x8.27") | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2138 | B4 (10.12"x14.33") | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2139 | B5 (7.17"x10.12") | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2140 | Tabloid (11"x17") | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Page Setup (print preview view) > Orientation list

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2141 | Portrait | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2142 | Landscape | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Page Setup (print preview view) > Page margins list

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2143 | NormalNormalTop:0.75"Bottom:0.75"Left:0.7"Right:0.7" | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2144 | WideWideTop:1"Bottom:1"Left:1"Right:1" | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2145 | NarrowNarrowTop:0.75"Bottom:0.75"Left:0.25"Right:0.25" | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Page Setup (print preview view) > Scaling list

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2146 | No scaling | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2147 | Fit sheet on one page | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2148 | Fit all columns on one page | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2149 | Fit all rows on one page | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2150 | Custom scaling | — | list option | few/occasional | inside a dialog/pane | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Sheet tab bar

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2151 | Scroll to the previous sheet ‹ | — | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2152 | Scroll to the next sheet › | — | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2153 | All Sheets ☰ (list of sheets) | — | dropdown | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2154 | Worksheet tab (click = activate, double-click = rename, drag = reorder) | — | tab | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2155 | New sheet + | — | button | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |

### Status bar > Help Improve Office

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2156 | Give a compliment | — | button | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: Microsoft online service / legal pages |
| 2157 | Report a problem | — | button | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: Microsoft online service / legal pages |
| 2158 | Make a suggestion | — | button | many/occasional | default-visible chrome | **REMOVED** | needs Microsoft's servers or other people: Microsoft online service / legal pages |

### Status bar

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2159 | Workbook Statistics (left) | 工作簿统计信息 | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2160 | Average: n (selection aggregate) | 平均值: n (selection aggregate) | indicator | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2161 | Count: n | — | indicator | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2162 | Sum: n | 求和: n | indicator | many/frequent | default-visible; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2163 | Customize Status Bar ▾ (chevron) | — | dropdown | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2164 | Keyboard Shortcuts (keyboard icon) | 键盘快捷方式 | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2165 | Help Resources (?) | 帮助资源 | button | many/occasional | default-visible; a few uses per workbook | **LOCAL** | local help pane |
| 2166 | Help Improve Office (feedback icon) | 帮助改进 Office | button | many/occasional | default-visible; a few uses per workbook | **REMOVED** | feedback to Microsoft |
| 2167 | Zoom Out (−) | 缩小 | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2168 | Zoom 100% ▾ | — | combobox | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2169 | Zoom In (+) | 放大 | button | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2170 | Enter Full Screen | 进入全屏 | toggle | many/occasional | default-visible; a few uses per workbook | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |

### Status bar > Customize Status Bar ▾

| # | name (en) | name (zh) | kind | users/freq | evidence | impl | note |
|---|---|---|---|---|---|---|---|
| 2171 | Average (with live value) | 平均值 | checkbox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2172 | Count (with live value) | — | checkbox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2173 | Numerical Count (with live value) | — | checkbox | many/occasional | default-visible chrome | **CODE** | code: picker / live mode / exact output / already hand-built, or a deterministic check |
| 2174 | Min (with live value) | 最小值 | checkbox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2175 | Max (with live value) | 最大值 | checkbox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |
| 2176 | Sum (with live value) | 求和 | checkbox | many/frequent | one menu away; on the type-format-sum-sort path; used many times per workbook | **CODE** |  |


## Cloud → local (the networked controls that keep their slot)

| Excel for the web | here |
|---|---|
| Cloud "Saved" icon and its OneDrive › Documents flyout | "Saved on this computer" with a flyout This computer › workbook; it turns red and says "Not saved" when the browser refuses storage |
| File > "Autosaved online to Documents" | "Saved on this computer" (or "Not saved on this computer") |
| Start page: Upload file / Recent / Favorites / file table | open a file from this computer; workbooks saved on this computer with ☆ favourites; Owner "Me" |
| Start page templates (online) | six bundled templates (Budget, Lists, Calendar, Planner, Invoice, Home) under the same chips and search box |
| Share tab, Share ▾, File > Share | save a copy (.xlsx / PDF / CSV) on this computer; Copy Link copies a reference to the range, Link to this Sheet copies `#Sheet!A1` |
| File > Create a Copy > Create a copy online | Create a copy (in your workbooks on this computer) |
| File > Info: Location, Build, Third-Party Notices | This computer; this app's build; the open-source libraries |
| Comments, Show Comments, New/Previous/Next/Delete Comment, Clear Comments | comments are notes-to-self (author = the name in Settings) in a Comments pane; purple corner marker |
| Show Changes, Reset Changes Pane | the edits made on this computer (undo history with time and cell) |
| Version History | local version history |
| Refresh / Refresh All (Data, Table Design, PivotTable) | recalculates and refreshes the PivotTables of this workbook |
| Workbook Links | lists formulas that point to other workbooks, with Break Links |
| Help tab, Help Resources | local help pane + Ask Claude |
| Settings | local Settings: theme, language, your name, regional settings, Bring your Excel data |

## REMOVED (not shown anywhere; one row each in the inventory table)
App launcher and its 20 tiles · Account · Buy Microsoft 365 · Install Microsoft 365 apps · Shared with me · Catch up · Open in Desktop · Add-ins and the add-in store · Forms · PivotTable From Power BI · Get Data / Power Query / Data from Picture / Data from Power BI · Queries & Connections · Data Types (Stocks, Currencies, Geography) and Data Type Icons · Copy Link to This Workbook · Embed · Manage Access · Move File · Terms of Use / Consumer Health / Privacy · Session ID · Feedback, Contact Support, Help Improve Office / Formatting / Charting / Name Manager, Give feedback, Tell us what you think about Search · every "Learn more" link to Microsoft's online help · Immersive Reader (a Microsoft online service).

## Owner decides (works in Excel, can't work inside this artifact for a non-network reason; not shown)
| control | why | what would make it work |
|---|---|---|
| View > New Window | an artifact can't open a second window on the same workbook | a desktop-app API to open another window of the installed app |
| Page Setup > Print with "My local printer" | built (it opens the browser's print dialog), but artifacts may block printing; untested in the installed app | confirm in the installed app; "Export as PDF" always works |
| Home > Font: 显示或隐藏拼音字段 (Show or Hide Phonetic Field, zh UI only, not an inventory row) | phonetic guides need IME reading data this app doesn't keep | — |

## AI rows: what Claude does behind the control
| control | request | tool operations |
|---|---|---|
| Review > Spelling (F7) | check every text cell, fix clear typos, list old → new | getRows, setCells |
| Draw > Action Pen | after pen marks, Claude asks what they mean and does it | getRows, any applyOps |
| Insert / Chart > Statistical ▾ (Histogram, Pareto, Box and Whisker), Scatter ▾ Bubble, Combo ▾ Stacked Area - Column Clustered, Other Charts ▾ (Treemap, Sunburst, Radar ×3) | build the closest chart this app draws, with a helper table of formulas, and say how it differs | setCells, fillFormula, chart |
| Format As Table ▾ New Table Style..., Cell Styles ▾ New Cell Style... / Merge Styles... | ask what it should look like, apply it | format |
| Context menu ▸ Filter by Selected Cell's Value / Color / Font Color / Icon | filter the data to the matching rows | filter, hide |
| Context menu ▸ Sort: Cell Color / Font Color / Formatting Icon On Top | sort the matching rows to the top | sort, copy |
| PivotTable value ▸ Show Values As (6 ways), row label ▸ Subtotal, Repeat item labels, Blank line after each item, PivotTable > Show Details | helper column / rows with formulas, details sheet | setCells, fillFormula, insertRows, copy |
| Search box (⌥Q) anything not a command | "Ask Claude to …" | all tools |
| ✦ Ask Claude (tab row, ⌘⇧Y / Ctrl+Shift+Y) | conversation about the current file and selection; can do anything any control does | all tools |
Every AI change is one undo step, shows the list of verified changes (✓/✕ per operation) with "Undo these changes"; a reply that claims a change nobody made shows "No changes were made to the workbook."; Stop cancels; a second request while one runs is refused; Viewing mode refuses before sending; without Claude the control says so.

## Known limits (stated honestly)
- **Comments** are notes-to-self; .xlsx stores them as notes (real Excel shows notes, not threaded comments). Threaded comments from Excel open as notes.
- **Checkbox** cells save as TRUE / FALSE (Excel's new in-cell checkbox format is not written); they re-open in this app as TRUE/FALSE without the box.
- **Shapes and Text Box** are drawn by this app and placed as pictures; .xlsx gets a picture, not an editable Excel shape. 156 shapes are offered; uncommon ones are drawn with a simpler outline than Excel's.
- **Icon sets** with 4 or 5 icons, 3 Triangles, 3 Stars and 5 Boxes are written as the closest 3-icon set Excel knows.
- **Switch Row/Column** changes the chart here; the .xlsx chart keeps the original orientation.
- **Sheet Right-to-Left** is saved in .xlsx and read back, but this app still draws the grid left to right.
- **Regional Settings** changes how typed dates are read (month/day or day/month); number formats keep their codes.
- **Compatibility Version** (Formulas > Calculation Options) is stored with the workbook; this app's functions always calculate the Version 2 way.
- **Sheet protection** has no password (it prevents accidental edits); its options (format cells, insert/delete rows and columns, sort, filter) are honoured here and written to .xlsx.
- **More Options (…)** on the Single Line ribbon appears only when the ribbon doesn't fit the window, as in Excel.
- **Manual calculation**: dependent formulas wait for F9 / Calculate Workbook; a newly typed formula still calculates itself.
- **Sheet View** keeps named views of filters on this computer; .xlsx does not get them.
- **Page breaks**: manual breaks are honoured in print preview and PDF and saved in .xlsx; Excel's dashed page-break lines are not drawn on the grid.
- **Font Name / Font Size** are drop-down lists with Excel's sizes 8–72 (you can't type a size that isn't listed; use Format Cells > Font for others).
- **Chart Format pane**: legend font, fill and outline apply in this app; .xlsx keeps the legend position, not its font or fill.
- **Print** with "My local printer" depends on the window allowing the browser print dialog (see Owner decides).
- The research could not open some Excel panes (Spelling, Help, Performance, Manage Protection, Navigation) beyond their titles; their contents here are this app's own.

## Deviations from Excel for the web (and why)
| where | Excel for the web | here | why |
|---|---|---|---|
| tab row right | (no Copilot on the free account) | ✦ Ask Claude | owner rule: first-level Claude entry, where Copilot sits |
| shortcuts | ⌘⇧Y / Ctrl+Shift+Y free (⌘J / Ctrl+J is Copilot in Excel) | ⌘⇧Y / Ctrl+Shift+Y opens Claude | owner rule |
| Home | Add-ins group | not shown | the add-in store is online |
| Data | Get & Transform Data, Data Types groups | not shown | online services |
| View | New Window, Data Type Icons, Immersive Reader | not shown | owner decides / online |
| Help | Feedback, Contact Support | not shown | online |
| File > Info | OneDrive location, legal links, Session ID | This computer, build, notices | local app |
| Comments | threaded, with @mentions and replies | single-author notes-to-self | no other people |
| zh | Excel's Chinese labels as captured live | same; labels the research could not capture use this app's own Chinese. Captures that were misaligned by position are corrected with evidence from the live zh dumps: Merge Cells 合并单元格 (search list was dynamic), Insert link 插入链接 (zh-misc.txt cell menu), More Functions ▸ Statistical 统计 (pop-zh-4.txt). Shapes keep Excel's own (odd) zh wording as captured: Line 折线图, Cube 多维数据集, Snip and Round Single Corner Rectangle 单圆角矩形 (pop-zh-1.txt), and the gallery headings 形状 / 行 | QA r1 rejected the builder's 直线 / 立方体 / 剪去并圆化单角的矩形: the research shows Excel uses these labels in that menu |
- **Page Setup** (print preview Printer panel): paper, orientation, margins, scaling, gridlines, headings, black and white and centring are kept per sheet, saved with the workbook and written to / read from the .xlsx (QA r2). "Print: Active sheet / Entire workbook / Selection", "Ignore print area" and the printer are choices of the moment, as in Excel. Custom margins from an Excel file are kept until another preset is picked.
- **Filter by colour** (cell menu Filter ▸ Cell Color / Font Color, filter drop-down Filter By Color) is written to the sheet AutoFilter as an Excel colour filter (with its format in styles.xml) and read back (QA r2). A colour filter on a table (Format as Table) is applied here but not yet written to the table part.
- **PivotTable style and style options** are written to the .xlsx for Excel; when this app re-opens the file it does not read them back (the PivotTable keeps its default look here).
- **Circular references** (QA r2 decision): as in Excel, the cells of a cycle show 0 and dependants calculate from 0; a one-time warning in Excel's words names the first cell of the cycle. Iterative calculation is not offered. The .xlsx gets 0.
- A cell far away (for example XFD1048576): .xlsx saving is bounded (the sheet is written compactly, about 50 ms for the far-corner case; QA r2). CSV, CSV UTF-8 and ODS have no sparse form: a sheet that would need more than 20 million cells is refused with a message saying so, instead of hanging. Print preview counts pages beyond the first 400 instead of building them, and Print refuses more than 300 pages.
- **Waterfall and Funnel** are written to .xlsx as stacked column / bar charts with fixed values (Excel shows them as such); a small chart extension that Excel ignores lets this app re-open them as waterfall / funnel (QA r2). Native Excel waterfall / funnel charts (chartex parts) are not read.
- **Table AutoExpansion**: typing in the row right below a table extends it (its own undo step, as in Excel); typing in the column to its right does not add a column yet.
- **Function descriptions** in the autocomplete list and the argument card are this app's own wording, for about 140 common functions; other functions show their signature. The argument card lists the arguments without per-argument help text.
- **Column widths and row heights** (QA r2, from the real Excel exchange): unset columns are Excel's default 64 px (8.43 characters); nothing is auto-fitted on open or paste; set widths are written as Excel characters ((px − 5) / 7, customWidth) and read back. Rows here are 20 px (15 pt, written as defaultRowHeight); a file whose default row height is 14.25 pt (Excel's Aptos Narrow default) still shows 20 px rows, 1 px taller than Excel.

## Ribbon overflow fix (owner report, 2026-12-01)

- **What was wrong**: at 920 px (installed app, dark) the Single Line ribbon row was a scrolling strip (row 866 px wide, content 1638 px) with a visible scrollbar under it and half controls cut off next to "…"; "…" only scrolled the strip. The Classic ribbon scrolled the same way when narrow. Excel for the web never scrolls the ribbon.
- **Classic is the default** ribbon, as in Excel for the web; Single Line stays in Ribbon Display Options. Only a choice the user makes is remembered (new key `ribbonLayout`; the old `ribbon` key was written on every start, so it is ignored).
- **Classic layout matched to the original at 1920 px** (bench/excel tab-*.jpg, zh-home.jpg and the owner's zh screenshot): fixed card height on every tab, labelled groups with separators (also after the last group), big buttons with the icon on top and two-line captions ("Format As / Table ▾"), Alignment as a 3 × 3 grid + separator + Wrap Text / Merge & Center, Editing as AutoSum / Clear stacked + big Sort & Filter and Find & Select, one big button per chart type (Insert, Chart), Data > Queries as big buttons and Sort Ascending / Descending stacked, View > Sheet View and Zoom with their captions, the Draw pens drawn as pens, the Ribbon Display Options chevron inside the card at the bottom right, Excel's thin ▾ chevrons.
- **Icon colour accents** (own drawings, light and dark): yellow Fill Color bar and red Font Color bar that show the last colour used, amber Paste / Format Painter, red Conditional Formatting band, blue tables, green + / red × on Insert / Delete, green brush on Format and Cell Styles, blue chart bars, green refresh, and so on.
- **Narrow windows, Classic**: groups that do not fit collapse from the right into one group button (group icon, name, ▾); its drop-down holds the group itself, so every control, drop-down, split button and combo box works from there. If even the group buttons do not fit, the rest are under "…".
- **Narrow windows, Single Line**: controls that do not fit leave the row from the right end, one whole control at a time, and appear in the "…" drop-down in the same order (separators between groups); when everything fits there is no "…".
- No scrollbar and no clipped control in either layout at any width; checked at 1600 / 1400 / 1280 / 1024 / 920 / 800 / 600 / 400 px, every tab incl. Table Design, en and zh, light and dark, with Ask Claude open and on resize (fix-excel-ribbon/verify.mjs), plus the screenshot comparison test against the original (ribcmp.mjs, mirrored to research/alt-src/excel/qa-r3/).
- **Ask Claude shortcut** is ⌘⇧Y / Ctrl+Shift+Y (owner rule: Excel itself uses ⌘J / Ctrl+J for Copilot and ⌘K / Ctrl+K for Insert link; Shift+Y is not used by Excel on any platform per Microsoft's shortcut list, nor by Chrome, Safari, macOS or Windows). ⌘J no longer opens Claude.

### Round 2: the same interface, control by control (owner standard, 2026-12-01)

- **Measured layout**: every group of the Classic ribbon has the original's width and every control the original's position (1920 px, from bench/excel tab-*.jpg, zh-home.jpg and the owner's zh screenshot). The table is generated by a fitter (`x5/x5fit.css`, from fix-excel-ribbon/r2/fit.mjs) and applies to Classic only; narrow windows still collapse groups from the right.
- **Window chrome at the original's positions**: title bar 46 px (logo at 61, name at 107, search box 734–1186 with its placeholder at 781, Settings at 1840; the app launcher, Buy Microsoft 365 and account picture are removed), tab row 36 px with Excel's tab spacing (the selected tab keeps its width), Comments · Ask Claude (in Catch up's slot) · Editing ▾ · Share ▾ at Excel's sizes, formula bar boxes at y 188 (Name Box 8–130 with its ▾ inside, × ✓ fx box 140–226, formula box from 235).
- **Grid as Excel for the web draws a new workbook**: default columns 72 px, rows 18 px, row header 43 px with right-aligned numbers, 14.5 px header letters, and columns always reach the right edge of the window. Display only: unset widths and heights are still not written to the .xlsx.
- **Type and icons**: ribbon text in the system face at the sizes that give Excel's text widths (labels 11.25–11.5 px, group captions 9.75 px, tabs 13.5 px); thin chevrons; Excel-style combo boxes for font name, size and number format (the font box shows "Aptos Narrow", also in Chinese); redrawn silhouettes after the original (alignment boxes, "ab" strikethrough, slanted I, % and comma, decimal buttons with blue arrows, Conditional Formatting / Format as Table / Cell Styles, Insert / Delete / Format cells, chart types, Formulas function-category books, Share / Review / Data / View icons, Draw pens).
- **Phonetic Guide (拼音指南)** shows in Chinese at the end of the Font group, as in Excel; it asks Claude to add pinyin (AI row).
- **Greyed as in the original** when the state does not allow the command: Previous / Next Comment without comments, Delete Comment without one in the active cell, Pause Protection on an unprotected sheet, Sheet View Save / Options / Exit View in the Default view, Refresh outside a PivotTable, Slicer outside a table or PivotTable, Clear / Reapply without a filter, Breaks at A1 without page breaks, Show Details outside PivotTable values.
- **Test**: fix-excel-ribbon/r2/cmp2.mjs + cmp2.py (mirrored to research/alt-src/excel/qa-r3/) compares every control's ink box with the original's at ±3 px (order-preserving matching per ribbon row), separators, grid lines and region image difference, for 14 references, and writes marked pairs. Remaining deltas are listed in the QA report (qa-r3/residuals.txt).

### Round 3 (2026-12-01)
- Home (English and Chinese), Insert, Share, Page Layout, Formulas, Help, Draw and Chart match the original control by control at ±3 px at 1920 px (per-control test, qa-r3/r2/cmp2.mjs). The Font row and the Draw pens are placed on the original's measured ink positions; the formula bar's fx is drawn; × and ✓ are as light as Excel's; greyed controls use Excel's grey for icon and caption separately; Merge & Center is greyed inside a table, as in Excel.
- Table and PivotTable style galleries are drawn as Excel's previews (coloured header row with white dashes, banded rows, coloured bottom rule) in a framed strip; the Draw pens stand on Excel's 76 px pitch.

### Round 4 (2026-12-02): Classic at narrow widths, as Excel for the web shrinks it
- The Classic ribbon never scrolls and never shows "…". As the window narrows it steps down like the original (bench/office-narrow/excel): first the small buttons lose their captions (Cut / Copy / Format Painter, Wrap Text, Merge & Center, AutoSum, Clear) and Styles and Cells become three small labelled rows; then Sort & Filter and Find & Select become small icons (2 × 2); then Font re-flows to three rows, the number-format box narrows and Styles turns icon-only; then Number, Styles, Cells and Editing collapse together into big group buttons (icon, name, chevron); then Font and Alignment. Undo and Clipboard never collapse on Home. Other tabs collapse from the right.
- A collapsed group opens as a vertical labelled menu (as 数字 at 920 in the original); every control keeps its caption there and works as in the row.
- Tabs that do not fit move into a chevron after the last visible tab; picking one opens it. Comments · Ask Claude · Editing · Share size to their text (Chinese captions are no longer clipped) and drop to icons in narrow windows; Comments stays visible at 760.
- The measured 1920 layout table applies only while the ribbon fits; the per-control screenshot test is kept as an optional tool, not a gate.

## Quadrant-one test matrix

Every many + frequent control, tested individually with real mouse and keyboard by `qa/q1.mjs` (mac en-US light, win zh-CN dark). Cases: each entry, empty sheet, normal data, 20,000-row sheet, multi-area selection (⌘/Ctrl+click) where it applies, exact undo and redo, save/reload, .xlsx export → import, Chinese IME in the grid.

| control | entries tested | cases | result | bug found |
|---|---|---|---|---|
| Bold | ribbon, shortcut | ribbon, undo/redo, shortcut, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Italic | ribbon, shortcut | ribbon, undo/redo, shortcut, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Underline | ribbon, shortcut | ribbon, undo/redo, shortcut, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Align Text Left | ribbon, Align ▾ (single line), Format Cells pane | ribbon, undo/redo, Align ▾ (single line), Format Cells pane, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Align Text Right | ribbon, Format Cells pane | ribbon, undo/redo, Format Cells pane, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Align Center (mini toolbar) | mini toolbar | mini toolbar, undo/redo, reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Wrap Text | ribbon, Format Cells pane | ribbon, undo/redo, Format Cells pane, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Fill Color | split main, palette | split main, undo/redo, palette, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Font Color | split main, palette | split main, undo/redo, palette, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Font Name | combo | combo, undo/redo, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Font Size | combo, Format Cells pane | combo, undo/redo, Format Cells pane, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Bottom Border | Borders ▾, Format Cells > Border | Borders ▾, undo/redo, Format Cells > Border, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| All Borders | Borders ▾, Format Cells > Border | Borders ▾, undo/redo, Format Cells > Border, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Outside Borders | Borders ▾, Format Cells > Border | Borders ▾, undo/redo, Format Cells > Border, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Thick Outside Borders | Borders ▾, Format Cells > Border | Borders ▾, undo/redo, Format Cells > Border, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| No Border | Borders ▾, Format Cells > Border | Borders ▾, undo/redo, Format Cells > Border, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Merge & Center | split main, Merge ▾, mini toolbar | split main, undo/redo, Merge ▾, mini toolbar, reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Number Format | combo, Format Cells > Number > Percentage | combo, undo/redo, Format Cells > Number > Percentage, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Accounting | Accounting ▾ | Accounting ▾, undo/redo, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Percentage | ribbon, shortcut | ribbon, undo/redo, shortcut, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Comma | ribbon | ribbon, undo/redo, multi-area (B2 + C4), reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Increase Decimal | ribbon | ribbon, undo/redo, reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Decrease Decimal | ribbon | ribbon, undo/redo, reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Cell Styles: Comma / Currency | gallery | gallery, undo/redo, reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Format Painter | ribbon | ribbon, undo/redo, reload, empty, large(20k rows) | pass | — |
| Copy / Paste / Cut | ribbon Copy+Paste, ⌘C/⌘V, context menu Cut/Paste | undo/redo, ribbon, keyboard, context menu, Paste Special ▸ Values only, Keep Source Column Widths, Paste ▾ Values only, empty, large(20k rows) | pass | — |
| Insert (rows/columns/cells) | split main, Insert ▾ entries, context row/column header, ⇧⌘= | undo/redo, row header context, split main, empty, large(20k rows) | pass | — |
| Delete (rows/columns/cells) | split main, Delete ▾ entries, context column header | undo/redo, column header context, empty, large(20k rows) | pass | — |
| Format ▾: Column Width / Auto Fit / Format Cells | Format ▾, context Column Width ▸, ⌘1 | undo/redo, reload, xlsx round trip, Auto Fit Column Width, ⌘1, Format ▾, context menu | pass | — |
| AutoSum (Sum, Average, Max, Min) | split main, AutoSum ▾, Formulas tab, ⌥= | undo/redo, Average, Max, Min, ⌥=, multi-column, xlsx round trip | pass | — |
| Clear Contents | Clear ▾, Delete key, context menu | undo/redo, Delete key, context menu, empty, large(20k rows) | pass | — |
| Sort Ascending / Descending | Data tab, Sort & Filter ▾, context Sort ▸ | undo/redo, Sort & Filter ▾, context menu, Custom Sort, reload, xlsx round trip, empty, large(20k rows) | pass | — |
| Filter / Clear | Data tab, Sort & Filter ▾, ⇧⌘L, filter drop-down | undo/redo, Clear, shortcut, reload, xlsx round trip | pass | — |
| Find / Replace / Go to | Find & Select ▾, ⌘F, ⌃H, ⌘G | Find, undo/redo, Replace, Go to, large | pass | — |
| Table / Format As Table | Insert > Table, Format As Table ▾, ⌘L/⌘T | undo/redo, Format As Table ▾, reload, xlsx round trip | pass | — |
| PivotTable | Insert > PivotTable, PivotTable ▾ From Table/Range, field list | reload, xlsx round trip, field list, PivotTable tab | pass | — |
| Chart: Clustered Column | Insert > Clustered Column ▾, Chart > Change Chart Type | undo/redo, Change Chart Type, Format, reload, xlsx round trip | pass | — |
| Chart: Line | Insert > Line ▾, Chart > Change Chart Type | undo/redo, Change Chart Type, Format, reload, xlsx round trip | pass | — |
| Chart: Pie | Insert > Pie ▾, Chart > Change Chart Type | undo/redo, Change Chart Type, Format, reload, xlsx round trip | pass | — |
| New Comment | Insert > New Comment, Review > New Comment, context, ⌥⌘M | undo/redo, context menu, shortcut, reload, xlsx round trip | pass | — |
| Freeze Panes: Top Row | View > Freeze Panes ▾ | undo/redo, reload, xlsx round trip | pass | — |
| File: Blank workbook / Rename / Download a Copy / Export PDF, CSV | File menu, start page | File menu, start page | pass | — |
| Grid: headers, fill handle, Name Box, formula input, autocomplete, argument card, IME | mouse, keyboard, IME | column header, row header, Name Box, autocomplete, formula input, IME, fill handle | pass | — |
| Status bar: Average / Count / Sum + Customize | selection, Customize Status Bar ▾ | aggregates, customize | pass | — |
| Sheet tabs: New sheet, Insert, Rename, Hide, Delete, Paste Sheet | +, tab context menu | reload, xlsx round trip, +, context menu, undo | pass | — |
| Format Cells pane: Number categories (General, Number, Currency, Accounting, Date, Percentage, Custom) | Format Cells pane | Number, Currency, Accounting, Date, Percentage, General, xlsx round trip, Custom | pass | — |
| Conditional Formatting (Highlight Cell Rules > Greater Than) | Conditional Formatting ▾, pane Done | undo/redo, reload, xlsx round trip | pass | — |

## Tests run (2026-12-01, headless Chrome through Playwright, real mouse and keyboard, Claude stubbed)

| suite | what it does | result |
|---|---|---|
| qa/crawl.mjs + qa/presence.py | opens every ribbon tab (Classic and Single Line, incl. Table Design / Chart / PivotTable), every drop-down and submenu, clicks every menu item and ribbon button through its real entry, every context menu with its mini toolbar, File menu, start page, panes, dialogs, print preview, in en-US and zh-CN; checks each of the 2176 inventory rows | en-US: 1452 views, 3112 labels, page errors 0 · zh-CN: 1452 views, 3067 labels, page errors 0 · visible disabled controls: ['DISABLED::', 'DISABLED::Redo (⇧⌘Z)', 'DISABLED::Undo (⌘Z)'] · MISSING en: 0   zh label differs/missing: 0   untranslated in zh: 0   removed but shown: 0 |
| qa/order.py | the kept controls of each inventory menu / ribbon group appear in Excel's order | order checked in 108 menus / groups; out of order: 1 (the one flagged item is a false match: the dynamic Customize Status Bar menu is compared with AutoSum ▾) |
| qa/q1.mjs mac en-US light | quadrant-one matrix (below) | 47/47 controls passed (mac, en-US, light); page errors 0 |
| qa/q1.mjs win zh-CN dark (Ctrl keys; clipboard keys use ⌘ because the host is a Mac) | quadrant-one matrix (below) | 47/47 controls passed (win, zh-CN, dark); page errors 0 |
| qa/ai.mjs en-US | AI rows with a stubbed Claude that returns tool calls (Spelling, Histogram, Filter/Sort by color, New Cell Style, Show Values As): the workbook really changes, one undo step, change list; failure modes: “done” without a change, rate limited, offline, malformed op, double send, Stop, Viewing, no Claude; ⌘J and the Ask Claude button | 18/18 passed; page errors 0 |
| qa/ai.mjs zh-CN | AI rows with a stubbed Claude that returns tool calls (Spelling, Histogram, Filter/Sort by color, New Cell Style, Show Values As): the workbook really changes, one undo step, change list; failure modes: “done” without a change, rate limited, offline, malformed op, double send, Stop, Viewing, no Claude; ⌘J and the Ask Claude button | 18/18 passed; page errors 0 |
| qa/t2.mjs | storage refused (localStorage + IndexedDB throw: works, never claims “Saved”), poisoned x5 settings, poisoned saved workbook payload, hostile .xlsx (protection / right-to-left / page breaks / print area with markup), typing right after undo, 11 x5 commands each one undo step, undo to the bottom and redo to the top | 14/14 passed |
| qa/mkxlsx.mjs | builds research/filetest/excel/from-alt.xlsx through Download a Copy and reopens it through File > Open; 28 parts, XML well-formed, sheet element order valid | all items kept (qa/out/xlsx_roundtrip.json) |
| qa/widths.mjs | en/zh × light/dark × 1280/900/600/400: no horizontal scroll in Single Line, Classic, with a pane, dialog inside the window | fail 0 |
| rt.mjs (earlier .xlsx round-trip suite) | earlier suite | 14 pass, 0 fail |
| t4 (ported) | earlier suite | 26 pass, 0 fail |
| t6 Claude failure modes (ported: ⌘K → ⌘J) | earlier suite | 39 pass, 0 fail |
| t10 Windows key map (ported selectors) | earlier suite | 19 pass, 0 fail |
| func.mjs, t3, t7, t8 (earlier) | assert the old UI (old `.pop` menus, the old Format Cells dialog with OK and a Fill tab, old labels) | superseded by the Excel-for-the-web layout; their behaviours are covered by crawl/q1/ai (not counted as passing) |

Not tested: real Excel opening `from-alt.xlsx` and real Excel files coming in (the owner's last gate, see `research/filetest/excel/CHECKLIST.md`); printing to a physical printer; the installed app window; touch input for Draw with Touch; screen readers (the read-out shortcuts only checked to announce text).


## Independent QA r1 (2026-12-01)

Done by a tester who did not build the app, with its own scripts only (`research/alt-src/excel/qa-r1/`); headless Chrome through Playwright, real mouse and keyboard, served from 127.0.0.1 with every other request blocked (the four pinned CDN libraries are served from a local copy). The builder's report said MISSING ROWS 0 / LAYOUT MISSES 0 / OPEN P0/P1 0; this round found 9 P1 bugs and 97 layout misses. All were fixed in the sources (`alt-excel2/`), rebuilt with `build/mk.sh`, and re-tested on the final build.

### How the layout was checked
`crawl.mjs` opens every inventory location of Excel for the web through its real entry (tabs in Classic and Single Line, every ribbon menu and submenu, galleries, context menus with their mini toolbars, panes, dialogs, File menu, start page, print preview), sets up the data through the UI (typing, Insert > Table, Insert > Column, Insert > PivotTable), and records every visible labelled item in DOM order, in en-US and zh-CN. A second pass repeats the menus whose items depend on state (copied cells, a note, a print area, a hidden sheet, a copied sheet, a filter). `compare.py` matches each of the 2,176 inventory rows (parsed independently from `EXCEL_INVENTORY.md`) to its own location: exact English label, the Chinese label shown at the same item against Excel's captured zh, order inside the location (longest increasing subsequence), control kind, disabled state. Every flagged row was then judged by hand against the raw Excel dumps (`bench/excel/*.txt`).

### P1 bugs found and fixed
| # | bug | fix |
|---|---|---|
| 1 | Saving any workbook that contains a PivotTable without row or value fields yet (right after Insert > PivotTable) failed: "Couldn't build the .xlsx file" (TypeError in pivotXmlParts) | such a PivotTable is written as its cells only |
| 2 | Paste Special > Keep Source Column Widths: the paste was dropped from the undo history, so ⌘Z left the pasted cells | merge the two steps while they are on the undo stack |
| 3 | Data Validation > Apply with an input message or error alert: same pattern, the rule itself was dropped from the undo history (found by reading the code, verified fixed by `dlg.mjs`) | same fix |
| 4 | Paste Sheet and Duplicate (sheet tab menu, Format ▾ > Paste Sheet) could not be undone | one undo step, the new sheet is shown |
| 5 | File > Export > Download as PDF opened the print preview set to "My local printer" (it printed instead of saving a PDF) | opens with "Export as PDF"; Print saves the PDF |
| 6 | localStorage refused, IndexedDB working: the status said "Saved on this computer" but after a reload the workbook could not be found (start page empty) | the last-workbook pointer and the recent list are also kept in IndexedDB |
| 7 | Quadrant one implemented as AI: cell menu Filter ▸ Font Color (many + frequent in the inventory) went to Claude | Filter ▸ Cell Value / Cell Color / Font Color run as code, one undo step; Cell Icon stays AI |
| 8 | At 400–600 px the start page was centred wider than the window: "Create blank workbook" and "Upload file" were off-screen and unreachable | start page fits narrow windows |
| 9 | The search box still offered removed networked controls: "Get Data", "Get Data (from Text/CSV or Excel file)", "Queries & Connections" | hidden from the search list |

### P2 bugs found and fixed
TEXTBEFORE / TEXTAFTER ignored instance_num, match_mode and if_not_found (`=TEXTAFTER("a-b-c","-",2)` gave "b-c") · ⌘G / Ctrl+G did not open Go to although the menu shows it · Delete with Shift+⌘+- (the shortcut Excel for the web's Delete menu shows on Mac) did nothing · empty cells carrying only alignment / wrap / font / number format lost it on .xlsx import · Delete / Backspace did not delete a selected chart · PivotTable style and style options were always written to .xlsx as Light 16 without stripes · after a ribbon checkbox (Table / PivotTable Style Options, View > Show) ⌘Z did nothing until the grid was clicked · a typed note was thrown away when its card closed any way other than Save (Esc, clicking the ribbon). Also fixed: a regression introduced by this QA's own first layout patch (Stop if true moved into the rule area, which is rebuilt; Done then hit a null element) — caught by `dlg.mjs` before shipping.

### Layout misses found and fixed (97 inventory rows)
| area | Excel for the web | was | rows |
|---|---|---|---|
| Status bar | Customize · Keyboard Shortcuts · Help Resources · Zoom Out · 100% · Zoom In · Full Screen | Help Resources after Zoom In | 1 |
| Title bar | Search for tools, help, and more (Option + Q) | "Search tools, help and more" | 1 |
| Home > Clipboard | Format Painter (label shown, zh 格式刷) | aria/tooltip "Format painter: copy formatting to other cells (Esc to stop)", no label | 1 |
| Formulas | group "Name Manager" (名称管理器) | "Defined Names" | 1 |
| PivotTable tab | group "Insert Slicer" (插入切片器) | "Filter" | 2 |
| Insert > Shapes (zh) | 折线图 · 多维数据集 · 单圆角矩形 as Excel shows them | the builder's 直线 · 立方体 · 剪去并圆化单角的矩形 (rejected: the zh dump shows Excel's own labels in that menu); headings 形状 / 行 | 3 |
| Insert / Chart > Combo (zh) | 列聚集 - 行 · 聚集列 - 次坐标轴 上的线 · 受约束的区域 - 列聚集 | this app's own wording | 6 |
| Font Size list | 8 … 24, 26, 28, 36, 48, 72 | no 26, 48, 72 | 3 |
| Font Name list | Theme font: Headings, then Body | Body first | 1 |
| Help > Function List | the Insert function dialog (Next, Insert with preview) | a separate "Function List" dialog with only Close | 3 |
| File > Options > Regional Settings | dialog title "Change regional format settings", note under the list | "Regional Settings" | 1 |
| More Accounting Formats / Currency | Symbol, then Decimal places | Decimal places first | 1 |
| Spin boxes (Decimal places, Indent) | Increase above Decrease (Indent: Increase Indent / Decrease Indent) | − before +, plus a second pair of indent buttons | 5 |
| Conditional Formatting pane | Stop if true above Format Style | below Custom Format | 2 |
| Fill Color ▾ | No Fill, Highlight when..., More Colors..., Eyedropper | Highlight when... last | 1 |
| Colour grids (Fill, Font, Border, Focus Cell, Tab colour) | swatches named "Blue, Accent 1, Lighter 80%" / "蓝色, 突出 1, 浅色 80%"; standard 深红色, 浅绿色 … | hex codes; 深红, 浅绿 | 5 |
| Find and Replace | Find box, wildcard hint, Replace with, Search options; Find next, Find all, Replace, Replace all | hint after Search options; Replace, Replace all, Find all, Find next | 5 |
| PivotTable Fields | Tools before search; Filters · Rows · Columns · Values; "Choose fields to add to the report…" | search first; Columns before Rows | 2 |
| Print preview Printer panel | Page setup / Format options / Pages are collapsible section buttons | static headings | 3 |
| Help > Keyboard Shortcuts | Excel's row order | reordered | 18 |
| Menus with state-dependent items (Insert ▾, Delete ▾, Format ▾, Hide & Unhide ▸, Print Area ▾, Notes ▾, sheet tab menu, table filter menu, Data Validation) | items stay in place, greyed when they don't apply | hidden | 18 |
| Insert ▾ / Delete ▾ | Shift+⌘+= / Shift+⌘+- shown on every insert / delete item | only on the first item (Delete showed ⌘-) | 11 |
| zh small labels | 插入复制的单元格 (no …); PivotTable Name box 数据透视表名称 | 插入复制的单元格...; English accessible name | 2 |
| Format Cells > Number > Custom | Delete above the code list | below | 1 |

Kept as the builder had them, with the research as evidence: Merge Cells 合并单元格 (the zh search list is dynamic, the captured 撤消 is a different suggestion), Insert link 插入链接 (zh-misc.txt cell menu; the inventory's 设置单元格格式 is misaligned by one), More Functions ▸ Statistical 统计 (pop-zh-4.txt; 统计图 is the chart menu). Rows of the Format Cells pane whose zh in the inventory came from the dictionary, not from a live capture (数字, 货币[0], Back → 关闭), keep this app's wording (数值, 货币, 返回).

### Quadrant-one test matrix (QA r1)
Derived independently from the inventory: every row Excel for the web's research marks many users + frequent (254 rows) mapped to the control it belongs to, plus the brief's list (cell entry, formulas and autocomplete, fill handle, clipboard, formats, borders, merge, rows/columns, sort/filter, freeze, tables, charts, conditional formatting, find/replace, sheet tabs, undo/redo, zoom, open/save/export, IME). `qa-r1/q1.mjs`: each entry through the real UI; normal sheet, empty sheet, 50,000-row sheet; multi-area (⌘/Ctrl+click) where it applies; undo restores and redo re-applies the exact workbook state; .xlsx export (File > Create a Copy > Download a Copy) → import (file input); reload. Run on mac / en-US / light and win (Ctrl keys) / zh-CN / dark.

| control | entries | cases (mac en light) | mac en light | win zh dark | note |
|---|---|---|---|---|---|
| Bold | ribbon, Meta+B | undo/redo, xlsx round trip, reload, multi-area, empty, large 50k (0.8s) | pass | pass | — |
| Italic | ribbon, Meta+I | undo/redo, xlsx round trip, multi-area, empty, large 50k (0.8s) | pass | pass | — |
| Underline | ribbon, Meta+U | undo/redo, xlsx round trip, multi-area, empty, large 50k (0.8s) | pass | pass | — |
| Font Name | combo, Format Cells > Font | undo/redo, xlsx round trip, multi-area, empty, large 50k (0.5s) | pass | pass | — |
| Font Size | combo, Format Cells > Font | undo/redo, xlsx round trip, multi-area, empty, large 50k (0.5s) | pass | pass | — |
| Grow Font | ribbon | undo/redo, empty, large 50k (0.8s) | pass | pass | — |
| Fill Color | split main, palette | undo/redo, xlsx round trip, multi-area, empty, large 50k (0.8s) | pass | pass* | win: palette: error page.click: Timeout 30000ms exceeded. |
| Font Color | split main, palette | undo/redo, xlsx round trip, multi-area, empty, large 50k (0.8s) | pass | pass* | win: palette: error page.click: Timeout 30000ms exceeded. |
| Bottom Border | Borders ▾, Format Cells > Border, More Border Styles | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass | — |
| All Borders | Borders ▾, Format Cells > Border, More Border Styles | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass | — |
| Outside Borders | Borders ▾, Format Cells > Border, More Border Styles | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass | — |
| Thick Outside Borders | Borders ▾, Format Cells > Border, More Border Styles | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass | — |
| No Border | Borders ▾, Format Cells > Border, More Border Styles | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass | — |
| Align Text Left | ribbon, Align ▾ (single line), Format Cells > Alignment | undo/redo, xlsx round trip, multi-area, empty, large 50k (0.8s) | pass | pass | — |
| Align Text Right | ribbon, Format Cells > Alignment | undo/redo, xlsx round trip, empty, large 50k (0.8s) | pass | pass | — |
| Align Center (mini toolbar) | mini toolbar, ribbon | undo/redo, xlsx round trip, empty, large 50k (0.8s) | pass | pass | — |
| Wrap Text | ribbon, Format Cells > Alignment | undo/redo, xlsx round trip, multi-area, empty, large 50k (0.8s) | pass | pass | — |
| Merge & Center | split main, Merge ▾, mini toolbar, with data: warning OK, Format Cells > Alignment | undo/redo, xlsx round trip, empty, large 50k (0.8s) | pass | pass | — |
| Number Format (combo) | combo, Format Cells > Number > Percentage | undo/redo, xlsx round trip, multi-area, empty, large 50k (0.5s) | pass | pass | — |
| Accounting | Accounting ▾, Format Cells > Number | undo/redo, xlsx round trip, empty, large 50k (0.8s) | pass | pass | — |
| Percentage | ribbon, shortcut ⇧+% | undo/redo, xlsx round trip, multi-area, empty, large 50k (0.8s) | pass | pass | — |
| Comma | ribbon, Cell Styles ▾ Comma | undo/redo, xlsx round trip, empty, large 50k (0.8s) | pass | pass | — |
| Cell Styles: Currency | gallery | undo/redo, xlsx round trip, empty, large 50k (0.8s) | pass | pass | — |
| Increase Decimal | ribbon | undo/redo, xlsx round trip, empty, large 50k (0.8s) | pass | pass | — |
| Decrease Decimal | ribbon | undo/redo, xlsx round trip, large 50k (0.8s) | pass | pass | — |
| Format Cells > Number categories (General/Number/Currency/Date) | Number, Currency, Date, General | undo/redo, xlsx round trip, empty, large 50k (1.2s) | pass | pass | — |
| Format Painter | ribbon | undo/redo, xlsx round trip, empty, large 50k (0.8s) | pass | pass | — |
| Copy + Paste | ribbon, keyboard, context menu | undo/redo, xlsx round trip, empty, large 50k (1.1s) | pass | pass* | win: keyboard: no effect / wrong result |
| Cut + Paste | ribbon, keyboard, context menu | undo/redo, xlsx round trip, empty, large 50k (1.1s) | pass | pass* | win: keyboard: no effect / wrong result |
| Paste Values only | Paste ▾, ⇧⌘V, context Paste Special ▸ | undo/redo, empty, large 50k (1.3s) | pass* | pass* | mac: ⇧⌘V: no effect / wrong result / win: Paste ▾: no effect / wrong result; Ctrl+Shift+V: no effect / wrong result; context Paste Special ▸: no effect / wrong result; large 50k: no effect |
| Keep Source Column Widths | context Paste Special ▸ | undo/redo, empty | pass* | pass* | mac: large 50k: no effect / win: context Paste Special ▸: no effect / wrong result; large 50k: no effect |
| Insert rows | split main, Insert ▾ Rows Above, row header ▸ Insert 1 Row Above, ⇧⌘= | undo/redo, xlsx round trip, empty, large 50k (0.8s) | pass | pass | — |
| Insert row below / column left/right (header menus) | column header ▸ Insert 1 Column Left, column header ▸ Insert 1 Column Right, Insert ▾ Columns to the Left | undo/redo, empty, large 50k (1.3s) | pass | pass | — |
| Delete rows / columns | Delete ▾ Rows, row header ▸ Delete Row, ⇧⌘- | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass* | win: row header ▸ Delete Row: error no element labelled "Delete Row" in .x5m |
| Delete column (header menu) | column header ▸ Delete Column, Delete ▾ Columns | undo/redo, empty, large 50k (1.3s) | pass | pass* | win: column header ▸ Delete Column: error no element labelled "Delete Column" in .x5m; empty: no element labelled "Delete Column" in .x5m; large 50k: no element labe |
| Hide row / column | row header ▸ Hide Row, Format ▾ > Hide & Unhide ▸ Hide Rows | undo/redo, xlsx round trip, empty, large 50k (1.2s) | pass | pass* | win: row header ▸ Hide Row: error no element labelled "Hide Row" in .x5m; empty: no element labelled "Hide Row" in .x5m; large 50k: no element labelled "Hide Row" in |
| Column Width | Format ▾ Column Width…, column header ▸ Column Width ▸ Custom, drag header border | undo/redo, xlsx round trip, empty, large 50k (1.6s) | pass | pass | — |
| Auto Fit Column Width | Format ▾, column header ▸ Column Width ▸ AutoFit, double-click header border | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass | — |
| Row Height | Format ▾ Row Height…, row header ▸ Row Height ▸ Custom | undo/redo, xlsx round trip, empty, large 50k (1.6s) | pass | pass | — |
| Format Cells (open) | ⌘1, context menu, Format ▾ |  | pass | pass | — |
| AutoSum: Sum | Home AutoSum ▾, Formulas AutoSum ▾, Home split main, ⌥= | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass | — |
| AutoSum: Average | Home AutoSum ▾, Formulas AutoSum ▾ | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass | — |
| AutoSum: Max | Home AutoSum ▾, Formulas AutoSum ▾ | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass | — |
| AutoSum: Min | Home AutoSum ▾, Formulas AutoSum ▾ | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass | — |
| Clear Contents | Clear ▾, Delete key, context menu | undo/redo, multi-area, empty, large 50k (1.3s) | pass | pass | — |
| Sort Ascending | Data tab, Sort & Filter ▾, context Sort ▸ | undo/redo, xlsx round trip, empty, large 50k (1.0s) | pass | pass | — |
| Sort Descending | Data tab, Sort & Filter ▾, context Sort ▸ | undo/redo, xlsx round trip, empty, large 50k (0.9s) | pass | pass | — |
| Custom Sort (dialog) | Data > Custom Sort, context Sort ▸ Custom Sort | undo/redo, large 50k (1.3s) | pass | pass | — |
| Filter on/off | Data tab, Sort & Filter ▾, ⇧⌘L | undo/redo, xlsx round trip, empty, large 50k (0.9s) | pass | pass | — |
| Filter dropdown: uncheck value + Apply / Select All / Clear | uncheck Apple + Apply | undo/redo, xlsx round trip | pass | pass | — |
| Filter dropdown: Sort A to Z | Sort A to Z | undo/redo | pass | pass | — |
| Clear filter | Data > Clear, Sort & Filter ▾ Clear | undo/redo | pass | pass | — |
| Context Filter ▸ Font Color / Cell Value (code) | context Filter ▸ Font Color | undo/redo | pass | pass | — |
| Find | Find & Select ▾ Find, ⌘F | large 50k (1.3s) | pass | pass | — |
| Replace / Replace all | Find & Select ▾ Replace, Ctrl+H | undo/redo, xlsx round trip, large 50k (1.6s) | pass | pass | — |
| Go to | Find & Select ▾ Go to, ⌘G, Name Box | large 50k (1.8s) | pass | pass | — |
| Table (Insert / Format As Table) | Insert > Table, Format As Table ▾, ⌘T | undo/redo, xlsx round trip | pass | pass | — |
| PivotTable | Insert > PivotTable, PivotTable ▾ From Table/Range | undo/redo, xlsx round trip | pass | pass | — |
| PivotTable field list: Rows + Values | field checkbox Qty (values) | undo/redo, xlsx round trip | pass | pass | — |
| Chart: Column | Insert > Column ▾ | undo/redo, xlsx round trip | pass | pass | — |
| Chart: Line | Insert > Line ▾ | undo/redo, xlsx round trip | pass | pass | — |
| Chart: Pie | Insert > Pie ▾ | undo/redo, xlsx round trip | pass | pass | — |
| Chart: Change Chart Type (Chart tab) | Chart > Line ▾ | undo/redo | pass | pass | — |
| Chart: Format pane + context Format / Delete | context Delete, Delete key on chart | undo/redo | pass | pass | — |
| Chart Format pane: legend font | Chart > Format | undo/redo | pass | pass | — |
| Shapes: Line / Pie | Shapes ▾ Line, Shapes ▾ Pie | undo/redo | pass | pass | — |
| New Comment | Insert > New Comment, Review > New Comment, context menu, ⌥⌘M | undo/redo, xlsx round trip, empty, large 50k (1.0s) | pass | pass | — |
| Freeze Panes: Top Row | View > Freeze Panes ▾ | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass | — |
| Insert link | context menu, ⌘K | undo/redo, xlsx round trip, empty, large 50k (1.2s) | pass | pass | — |
| Conditional Formatting: Greater Than | Conditional Formatting ▾ > Highlight Cell Rules ▸ Greater Than | undo/redo, xlsx round trip, empty, large 50k (2.5s) | pass | pass | — |
| New sheet (+) | +, tab context Insert | undo/redo, xlsx round trip, empty, large 50k (0.4s) | pass | pass | — |
| Rename sheet | tab context Rename…, double-click tab | undo/redo, xlsx round trip, empty, large 50k (1.3s) | pass | pass* | win: double-click tab: no effect / wrong result |
| Delete / Hide sheet | tab context Delete, tab context Hide | undo/redo | pass | pass | — |
| Copy Sheet + Paste Sheet | tab context | undo/redo, empty, large 50k (1.7s) | pass | pass | — |
| File > Rename / title rename | File > Rename, title box |  | pass | pass* | win: File > Rename: no effect / wrong result; title box: no effect / wrong result |
| File > New > Blank workbook / start page Create blank | File > New ▸ Blank workbook, start page |  | pass | pass | — |
| File > Export: PDF, CSV, CSV UTF-8, Download a Copy | Download as PDF, Download as CSV, Download as CSV UTF-8, Download a Copy |  | pass | pass | — |
| Type a value + Enter / Tab | keyboard | undo/redo, xlsx round trip, empty, large 50k (0.4s) | pass | pass | — |
| Formula input (formula bar) + autocomplete | formula bar, autocomplete Tab | undo/redo, xlsx round trip, empty, large 50k (0.4s) | pass | pass | — |
| Fill handle drag (series) | drag handle | undo/redo, xlsx round trip | pass | pass | — |
| Select column/row by header | column header click |  | pass | pass | — |
| Status bar: Average / Count / Sum | selection |  | pass* | pass* | mac: selection: error sum 19 not shown: Workbook Statistics Average: 2.33 Count: 7 Sum: 14 − 100% + / win: selection: error sum 19 not shown: 工作簿统计信息 平均值: 2.33 计数: 7 求和: 14 − 100% + |
| Undo / Redo buttons | ribbon Undo/Redo | undo/redo, empty, large 50k (1.1s) | pass | pass | — |
| Zoom | Zoom In, Zoom Out |  | pass | pass | — |
| Chinese IME in the grid (Enter during composition) | grid, formula bar | grid commit, undo, formula bar commit | pass | pass | — |

`pass*` = the entries that ran passed; the failures listed are limits of the test host, each checked by hand: Ctrl+C / Ctrl+V / Ctrl+A on a Mac host with Windows keys emulated do not produce clipboard or select-all events (the same actions pass with ⌘ and through the ribbon and menus); ⇧⌘V does not fire a paste event in headless Chrome (Paste ▾ > Values only and the context menu pass); the harness could not find dynamic zh labels such as 删除 行 3 (checked by hand: present, correct and working); the status-bar check selected the wrong column once after a header click (re-checked by hand: Average / Count / Sum correct in en and zh).

### Dialog and pane controls (QA r1, `qa-r1/dlg.mjs`)

Each control changes the workbook through the real UI; ⌘Z / Ctrl+Z as many times as steps were recorded restores the exact state, redo re-applies it; every changed value is compared after .xlsx export → import.

| control | mac en light | win zh dark |
|---|---|---|
| Data Validation: Whole number between 1 and 10 | pass | pass |
| Data Validation: List source + Input Message + Error Alert (Warning) | pass | pass |
| Data Validation: Clear All | FAIL: workbook unchanged | FAIL: workbook unchanged |
| Format Cells > Number: decimal places ▴▴ + thousands separator + red negative style | pass | pass |
| Format Cells > Currency: Symbol € | pass | pass |
| Format Cells > Date: pick a type | pass | pass |
| Format Cells > Custom: type a code | pass | pass |
| Format Cells > Alignment: Indent ▴, Vertical Top, Orientation 45°, Vertical by Letter | pass | pass |
| Format Cells > Font: name, size, superscript, color | pass | pass |
| Format Cells > Border: Dashed line + All Borders | pass | pass |
| Conditional Formatting pane: Highlight Top or Bottom values | kept? /sheets/0/cf want [{"range":"B2:B7","style":0,"type":"top","v1":"2","v2":""}] got [{"bg":"#FBD5D2","fg":"#8E1B12","range | kept? /sheets/0/cf want [{"range":"B2:B7","style":0,"type":"top","v1":"2","v2":""}] got [{"bg":"#FBD5D2","fg":"#8E1B12","range |
| Conditional Formatting pane: Data Bars | kept? /sheets/0/cf want [{"barC":"#638EC6","range":"B2:B7","style":0,"type":"bar","v got [{"barC":"#638EC6","range":"B2:B7","s | kept? /sheets/0/cf want [{"barC":"#638EC6","range":"B2:B7","style":0,"type":"bar","v got [{"barC":"#638EC6","range":"B2:B7","s |
| Conditional Formatting pane: Color Scales | kept? /sheets/0/cf want [{"cols":["#63BE7B","#FFEB84","#F8696B"],"range":"B2:B7","st got [{"cols":["#63BE7B","#FFEB84","#F8696 | kept? /sheets/0/cf want [{"cols":["#63BE7B","#FFEB84","#F8696B"],"range":"B2:B7","st got [{"cols":["#63BE7B","#FFEB84","#F8696 |
| Conditional Formatting pane: Icon Sets | kept? /sheets/0/cf want [{"range":"B2:B7","set":"3Arrows","setName":"3 Arrows (Color got [{"range":"B2:B7","set":"3Arrows","st | kept? /sheets/0/cf want [{"range":"B2:B7","set":"3Arrows","setName":"3 Arrows (Color got [{"range":"B2:B7","set":"3Arrows","st |
| Conditional Formatting pane: Format cells where a formula is true | kept? /sheets/0/cf want [{"range":"B2:B7","style":0,"type":"formula","v1":"$B2>5","v got [{"bg":"#FBD5D2","fg":"#8E1B12","rang | kept? /sheets/0/cf want [{"range":"B2:B7","style":0,"type":"formula","v1":"$B2>5","v got [{"bg":"#FBD5D2","fg":"#8E1B12","rang |
| Conditional Formatting: Stop if true + Clear Rules from Selected Cells | FAIL: workbook unchanged | FAIL: workbook unchanged |
| Custom Sort: two levels (Item A-Z, then Qty Z-A) | pass | pass |
| Remove Duplicates: all columns | pass | pass |
| Split Text to Columns: Comma | pass | pass |
| Table Design: Alt Text | kept? /sheets/0/tables/0/altD want "Fruit table" got undefined; /sheets/0/tables/0/altT want "Fruit" got undefined | pass |
| Table Design: Resize Table | pass | pass |
| Table Design: Total Row + Banded Columns + First Column | kept? /sheets/0/rows/7 want [{"s":{"b":1},"v":"Total"},{"f":"SUBTOTAL(109,Table1[Qty])", got [{"s":{"b":1},"v":"Total"},{"cv": | kept? /sheets/0/rows/7 want [{"s":{"b":1},"v":"Total"},{"f":"SUBTOTAL(109,Table1[Qty])", got [{"s":{"b":1},"v":"Total"},{"cv": |
| Table Design: Table Name | pass | pass |
| Table Design: style gallery | pass | pass |
| Page Setup: Landscape, A4, Fit sheet on one page, gridlines, headings, center | FAIL: workbook unchanged | FAIL: workbook unchanged |
| Page Layout: Set Print Area | pass | pass |
| Chart: Chart Title ▾ Above Chart + edit title | pass | pass |
| Chart: Legend ▾ Bottom | pass | pass |
| Chart: Data Labels ▾ Outside End | pass | pass |
| Chart: Axis Titles ▾ Primary Vertical | FAIL: workbook unchanged | FAIL: workbook unchanged |
| Chart Format pane: title text + legend position | pass | pass |
| Chart: Switch Row/Column | kept? /sheets/0/charts/0/swap want true got undefined | kept? /sheets/0/charts/0/swap want true got undefined |
| PivotTable: Summarize Values By Average (value context menu) | pass | pass |
| PivotTable: Banded Rows option + style gallery | kept? /sheets/0/pivots/0/opts want {"bandR":1} got undefined | kept? /sheets/0/pivots/0/opts want {"bandR":1} got undefined |
| Name Manager: New name | pass | pass |
| Regional Settings: English (United Kingdom) | FAIL: workbook unchanged | FAIL: workbook unchanged |
| Find and Replace: Match case + Replace all | pass | FAIL: error no element labelled "Replace all" in .x5dlg |
| Row Height dialog: points | pass | pass |
| Sheet tab: Tab Color | pass | pass |
| Sheet: Hide / Unhide dialog | pass | pass |
| Protection: Protect sheet (Manage Protection) | FAIL: workbook unchanged | FAIL: workbook unchanged |

Judged by hand: Conditional Formatting rules come back with explicit fill / font colours for preset 0 and `=` in front of a formula: same rules (checked rule by rule); "workbook unchanged" for Regional Settings and Manage Protection is a limit of the snapshot (BOOK.region and an empty protection object are not in it; both checked by hand); Data Validation Clear All closes the dialog at once (checked by hand that the rule is removed, one undo step); Axis Titles ▾: the test clicked the wrong item (checked by hand). Not kept in .xlsx, documented under Known limits: Page Setup print options, chart Switch Row/Column, PivotTable style read-back.

**Formulas:** 123/123 functions correct (typed into cells) incl. dynamic arrays (SEQUENCE spill, FILTER, SORT, SORTBY, UNIQUE, LET, TEXTSPLIT), XLOOKUP/XMATCH, dates, text, financial and error values; circular reference does not hang (`#CIRC!`, P3); recalculation after an edit correct. Failures: none.

**Hostile and broken files:** 15/16 files with no script execution, no network request, no hang, app usable afterwards (script and markup in cells / sheet names / defined names, javascript: and WEBSERVICE/IMAGE formulas, XXE, billion laughs, 300 MB zip bomb, XFD1048576 cell with a sheet-wide merge, absurd numbers, random bytes, truncated zip, empty file, OLE garbage .xls, HTML saved as .xls, CSV formula injection, 20,000-column and 200,000-row CSV; file picker and drag-drop). Failures: ['huge_dim.xlsx: not usable after import: null'].

**Storage refused:** localStorage throws: pass (status "Saved on this computer", after reload ['a', True]); IndexedDB throws: pass (status "Saved on this computer", after reload ['a', True]); both throw: pass (status "Not stored here. Export to keep it", after reload [None, False]).

**AI rows en:** 22/22 (chat with two tool calls = one undo step; claim without change and tool failure with claimed success reported as "No changes were made"; malformed ops; rate limited, offline, network, refused, truncated; second request cancels the first; Stop; Spelling and Histogram AI controls one undo step; markup in AI text and in AI-written cells inert; Claude unavailable explained). Failures: [].

**AI rows zh:** 22/22 (chat with two tool calls = one undo step; claim without change and tool failure with claimed success reported as "No changes were made"; malformed ops; rate limited, offline, network, refused, truncated; second request cancels the first; Stop; Spelling and Histogram AI controls one undo step; markup in AI text and in AI-written cells inert; Claude unavailable explained). Failures: [].

**Widths and removal:** 48/64 combinations of 1280/900/600/400 × Single Line/Classic × browser/installed × en/zh × light/dark with no page error, no horizontal page scroll, Ask Claude visible, pane and dialog inside the window, nothing clickable under the installed window's drag strip; the remaining flags are the tab row at 400 px, which scrolls sideways (checked by hand: every tab reachable). Removal: 9 names of removed controls found visible, all judged legitimate (group label Queries & Connections; PivotTable ▾ From Table/Range; Workbook Links and Spelling are LOCAL/AI equivalents; generic words); search box offers none.

**from-alt.xlsx round trip:** 27/27 items kept after Download a Copy → File input.


Judged by hand: the one hostile-file "failure" (huge_dim.xlsx) is the test typing into a sheet-wide merged area, where Excel also sends the entry to the merge's first cell; the file opened in 1.5 s, nothing executed, no network.

### Left open (P2 / P3), stated honestly
- P2: saving a sheet whose used range is enormous (a cell at XFD1048576) hangs in the .xlsx writer, which walks the whole used range (a 100,000 × 300 range takes about 10 s). Opening such a file is fine.
- P2: Page Setup print options (orientation, paper, margins, scaling, gridlines, headings, centring) are not saved with the workbook or in the .xlsx.
- P2: a filter by cell or font colour is not written to the .xlsx (rows come back visible).
- P3: circular references show `#CIRC!` (Excel: 0 plus a warning); Insert link (⌘K) uses this app's small Link card, not Excel's Insert Link dialog; a pasted or duplicated sheet is named "Sheet1 copy" (Excel: "Sheet1 (2)"); conditional-format preset colours differ slightly from Excel's (#FBD5D2 / #8E1B12 vs #FFC7CE / #9C0006); Download as PDF goes through the print preview with "Export as PDF" selected (Excel offers a direct download); Axis Titles ▸ Rotated Title asks for the title text instead of inserting "Axis Title"; PivotTable style and style options are not read back when this app re-opens its own file; a file with impossible values (absurd.xlsx) opens as an empty sheet without a warning; the Zoom box in the status bar is a button with a menu (Excel: an editable combo box).

### Not tested
Real Excel opening `from-alt.xlsx` and real Excel files coming in (owner's last gate, `research/filetest/excel/CHECKLIST.md`); the installed app window itself (installed mode was emulated with a stubbed `desktop` capability: drag strip and layout only); printing to a physical printer; a real Claude (all AI paths use a stub that executes tool calls); real Windows (Windows keys were emulated on a Mac host, so Ctrl+C / Ctrl+V / Ctrl+A clipboard and select-all could not be exercised; ⇧⌘V paste values does not fire in headless Chrome); touch input for Draw; screen readers; two windows on one workbook.

### Test-side mistakes (counted apart from app bugs)
About 30 of this QA's own script errors were found and corrected during the round (wrong model field names, a stub with `range` instead of `start`, label lookups in zh using the inventory's misaligned captures, clicking a chart's title instead of its plot, expecting one undo step where Excel records several, a snapshot that compared caches and default widths, typing at an off-screen cell, English swatch names in zh). None of them is counted as an app bug.

## Independent QA r2 (2026-12-01)

Second independent tester (neither the builder nor QA r1), own scripts only (`research/alt-src/excel/qa-r2/`), headless Chrome through Playwright, real mouse and keyboard, served from 127.0.0.1 with every other request blocked (the four pinned CDN libraries from a local copy). Windows was emulated with a Windows user agent and `navigator.platform = Win32` (the app then maps every shortcut to Ctrl). Before any change the sources rebuilt byte-identical to the shipped file (`DOCK_ART`, `INSTALL_PROMPT`, `st!=="installed"` present). All fixes are in the sources (`build/r2_patch.py`, `x5/x5r.js`, small edits in `x5/x5a.js`, `x5c.js`, `x5d.js`, `x5e.js`, `x5h.js`, `x5.css`, `x5/i18n_r2.json`), rebuilt with `build/mk.sh`, and every suite below was re-run on the final build.

### How the layout was checked
`crawl2.mjs` drives an en-US page and a zh-CN page with the same real clicks (the zh page clicks the element at the same DOM path the en page found by label) through 200+ locations in both ribbon modes: every tab, every ribbon menu and submenu, galleries, all dialogs and panes (Insert Function, Function List, Name Manager + New, Split Text to Columns, Remove Duplicates, Custom Sort + Options, Data Validation's three tabs, Custom AutoFilter, Manage Protection + Options, PivotTable Settings, Chart Data and Format with every section expanded, Sheet View, Regional settings, Insert link, Comments, Notes, Workbook Statistics, Find/Replace/Go to, Row Height/Column Width, More Border Styles, More Accounting Formats, More Colors, every Format Cells card and all 12 number categories, Conditional Formatting Greater Than / New Rule / Manage Rules, print preview), every context menu (cell, range, row header, column header, sheet tab + Tab Color, table cell + Insert/Delete/Table, chart, shape, PivotTable row label and value + their submenus) and the contextual tabs (Table Design, Chart, PivotTable). `compare.py` matches each of the 2,176 inventory rows to its location (exact en label, zh at the same item, order, disabled state); every flag was judged by hand against the raw Excel dumps (`bench/excel/*.txt`, `pivot.jpg`, `autocomplete.jpg`, `dump-home-simplified.txt`). `removal.py` / `final.mjs` scan all visible text, aria-labels, titles and placeholders of every tab and top menu in both modes and languages for the names of removed controls.

### P1 found and fixed
| # | bug | fix |
|---|---|---|
| 1 | Page Layout > Page Setup (print preview) on a sheet with a far-away cell (XFD1048576) built tens of millions of page objects and crashed the tab (all edits since the last autosave lost) | pages after the first 400 are counted, not built; the preview says the true total ("for a total of 42,432,942 pages"), Print refuses more than 300 pages with that number |
| 2 | Drag-and-drop of the selection border to move cells, and Option/Ctrl + drag to copy, did not exist (quadrant one; continuous manipulation must be code) | hover the selection edge → move pointer; drag shows a dashed outline; drop moves (one undo step); Option (Mac) / Ctrl (Windows) copies; dropping on data asks "There's already data here. Do you want to replace it?" |
| 3 | Waterfall and Funnel charts were dropped when this app re-opened its own .xlsx (26 charts saved, 24 came back) | a small chart extension (ignored by Excel) records type and range; re-open restores them (26/26) |

### P2 found and fixed (incl. r1's three open P2)
- r1 open: **saving .xlsx with a cell at XFD1048576 hung**: huge sparse sheets are written compactly and the cell references (cells, rows, dimension, hyperlinks, notes and their VML anchors, ignoredErrors) are put back; 49 ms, file re-opens with every cell, note and link. CSV / CSV UTF-8 / ODS (no sparse form) refuse a sheet over 20 million cells with a message instead of hanging.
- r1 open: **Page Setup options not saved**: kept per sheet, saved with the workbook, written to `<pageSetup>`, `<printOptions>`, `<pageMargins>`, `<pageSetUpPr fitToPage>` and read back (paper, orientation, margins, scaling incl. custom %, gridlines, headings, black and white, centring).
- r1 open: **filter by colour not written to .xlsx**: written as `<colorFilter dxfId>` with its dxf, read back, rows filtered again.
- `#CIRC!` (r1 P3) — decision: follow Excel. Cells of a cycle show 0, dependants calculate from 0, a one-time warning in Excel's words names the first cell; the .xlsx gets 0. Reason: a cell value Excel never shows (`#CIRC!`) breaks formulas that depend on it differently from Excel and confuses a long-time user.
- Typing an error literal (`#N/A`, `#DIV/0!` …) stored text: now the error value (sorts after TRUE/FALSE, ISERROR TRUE, written as an error).
- Typing in the row right under a table did not extend the table (Excel's AutoExpansion), and structured references (`Table1[Units]`) kept the old range after any table resize: both fixed (AutoExpansion is its own undo step, as in Excel).
- While typing a formula, clicking another sheet's tab committed the half-typed formula; now you point at a cell there (`=Sheet2!A1+1`, Enter returns to the first sheet).
- The argument help card did not appear after accepting a function from the autocomplete list with Tab.
- A date typed as 2026-01-05 kept the ISO look; Excel shows the regional short date (1/5/2026; 05/01/2026 for English (UK); 2026/1/5 for Chinese).
- Regression from r1: the unscoped `.x5sec` rule for the print-preview section buttons turned the Chart Format pane's sections into a row (body beside the heading, chevron pointing the wrong way). Scoped to `button.x5sec`.
- P3 fixed: with a Chinese UI, `2026年1月5日` and `1月5日` are dates.

### Layout misses found (33 rows), all fixed
| area | Excel for the web | was | rows |
|---|---|---|---|
| Home > Number Format list | General, Number, Currency, Accounting, Short Date, Long Date, Time, Comma, Percentage, Fraction, Scientific, Text, More Number Formats... (zh 常规 … 千位分隔 … 其他数字格式...) | Comma (no decimals), Percent, Short date, Date (ISO), Long date, Custom… in another order | 8 |
| File > Info | Location, Build, Third-Party Notices, Always open view-only | Build last, separators | 1 |
| Menus with state-hidden items (e.g. Freeze Panes ▾) | no stray separator | a separator left at the end | 1 |
| Filter drop-down | Sort By Color / Filter By Color greyed when the column has no colour | always active | 2 |
| Function autocomplete | fx + name + one-line description | name only | 1 |
| Argument help card | signature (current argument bold), Description, arguments, Collapse, Close | signature only | 1 |
| PivotTable Fields | fields list left, Filters / Rows / Columns / Values stacked right; PivotTable tab active after Create PivotTable | list on top, 2×2 grid; Insert tab stayed | 2 |
| Create / Move PivotTable | Location disabled while New Worksheet is chosen | always enabled | 1 |
| Chart > Format pane | Font Color ▾, Fill ▾, Outline ▾ buttons with Excel's colour menu (Legend ×3, each Series ×2) | browser colour inputs | 5 |
| Range picker "You can select cells directly on the grid" | button next to Apply to and the value (Conditional Formatting), and in Resize Table | missing / a text hint | 3 |
| Single Line ribbon (default) Home | Format Painter after Clipboard; Strikethrough before Double Underline | Format Painter hidden; Double Underline first | 2 |
| Format Cells > Currency / Accounting Symbol (zh) | € 欧元 (€ 123) · £ 英语(英国) · ¥ 简体中文(中国大陆) · CHF 法语(瑞士) · 无 | English in the zh UI | 5 |
| Chart Format pane sections (regression, see P2) | heading row, body below | body beside heading | 1 |
| View > Zoom and status bar Zoom (fixed in the coordinator round) | editable "100%" combo box: type a value + Enter, ▾ opens the presets, limits 10%–400% | a button with a menu (r1 P3) | 2 |

Kept as found, with evidence: r1's zh decisions (合并单元格, 插入链接, 统计, 货币, 返回) hold against the dumps; 单圆角矩形 appears twice because Excel's zh menu has it twice; axis sections in the Chart Format pane have an on/off switch Excel's research did not show (an extra control, not a missing one).

### r1 fixes re-verified (own steps, `r1fix.mjs`, `crawl2.mjs`)
All 9 P1 held (empty PivotTable saves; Keep Source Column Widths and Data Validation + Input Message one undo step; Duplicate / Paste Sheet undo; Download as PDF saves a PDF; localStorage refused + IndexedDB: workbook back after reload; cell menu Filter ▸ Font Color is code; start page fits 400 and 600 px; search offers no removed commands) and the 9 P2 sampled (TEXTAFTER/TEXTBEFORE instance and if_not_found, ⌘G, ⇧⌘-, ribbon checkbox then ⌘Z, note kept after Esc, Delete removes a chart). 45 of r1's 97 layout rows checked against the dumps: status bar order, search placeholder, Format Painter label, Formulas group "Name Manager", zh shapes 折线图 / 多维数据集 / 单圆角矩形 and headings 形状 / 行, the three combo zh names in Insert and Chart, font sizes 26/48/72, Headings before Body, Function List = Insert function dialog with Next / Insert with preview, Regional dialog title, Symbol before Decimal places, Increase above Decrease, Stop if true above Format Style, Fill menu order, swatch names en/zh, Find and Replace order, PivotTable Fields order, print-preview section buttons, greyed state-dependent items (16 seen, all state-dependent), Insert ▾ shortcut on every item, 插入复制的单元格, Custom Delete above the list: all held. One r1 change regressed another place (the `.x5sec` rule, fixed above).

### Behaviour r1 could not test (now tested)
`beh.mjs` (mac en-US and Windows-emulated zh-CN, 51 checks each): clipboard through real ClipboardEvents (copy, cut+paste moves, external TSV with dates / percents / quoted newlines / formulas, Shift+Mod+V values only via keydown + the paste event Windows sends; on the Mac host Ctrl+V gives no paste event, so on Windows the paste event was dispatched as the browser would), fill handle (numbers, weekdays, Item 1→3, months, dates, relative formulas, single value copies, double-click fill down, one undo step), drag move/copy, drag-resize of columns and rows, IME through CDP (Enter during composition does not commit or move; F2 + IME; formula bar), range picking by mouse in the cell and in the formula bar, autocomplete with description, Tab completion, argument card, typed and pointed cross-sheet references, relative/absolute references on paste, F4, circular reference, structured references incl. AutoExpansion, sort ascending/descending with numbers, text, logicals, errors and blanks in Excel's order, filter with (Blanks) and undo, freeze top row + scroll. `perf.mjs`: 50,001 rows pasted in 0.4 s; edit → recalculation of three whole-column SUM/SUMIF/COUNTIFS 0.3 s; 20 wheel scrolls 1.0 s; ⌘↓; sort 0.4 s; filter on 0.4 s; filter City = Paris 0.2 s; undo 0.1 s; .xlsx save 0.7 s. zh-CN: 2026/1/5, 2026-1-5, 2026年1月5日, 1月5日, ¥1,234.50, 12%, Accounting ▾ ¥. A chart redraws when its data changes. All 36 Insert chart gallery entries: 26 drawn by code (all render) and 10 sent to Claude (AI rows); all 26 survive .xlsx with their type.

### Results on the final build
| suite | what | result |
|---|---|---|
| `crawl2.mjs` classic + single, `compare.py` | 168 locations, 1,600 inventory rows matched per mode, en + zh by identical clicks; every flag judged by hand | layout misses above; all other flags are harness artefacts (titles, descriptions, dynamic labels such as "Delete Row 3"), LOCAL equivalents, or r1-justified zh |
| `beh.mjs` mac en-US / win zh-CN | clipboard, fill handle, drag move/copy, resize, IME, range picking, autocomplete, cross-sheet, references, tables, mixed sort/filter, freeze | 51/51 · 51/51 |
| `r1fix.mjs` | r1's 9 P1 and the sampled P2 | 32/32 |
| `fixes.mjs` | page setup kept (sheet, reload, .xlsx, re-import, second round trip), colour filter in .xlsx, element order | 18/18 |
| `far.mjs` | XFD1048576: .xlsx 90 ms, CSV / CSV UTF-8 / ODS refused with a message, Workbook Statistics, print preview 1.9 s (42,432,942 pages counted), select all + copy, sort, reload, re-open with note and link | 11/11 steps bounded, file re-opens with every cell |
| `perf.mjs` | 50k rows, zh-CN dates and currency, chart follows data, all 36 chart gallery entries, .xlsx round trip of 26 code-drawn charts | 23/23 |
| `ai.mjs` en / zh | Treemap, Sunburst, Merge Styles, Formatting Icon On Top, search fall-through (each: change made, one undo step, undo); rate limited, not granted, offline, truncated, malformed + false claim, Stop, double send, no Claude, markup inert | 28/29 · 28/29 (offline shows the generic message: P3) |
| `mkxlsx.mjs` | `research/filetest/excel/from-alt.xlsx`: 9 sheets, one per feature family, built through the UI, saved through Download a Copy, xmllint on every part, re-opened through the file input | 93/93 |
| `final.mjs` | removal scan (all text + aria/title/placeholder, every tab and top menu, both modes, en/zh); visible disabled controls; widths 1280/900/600/400 × light/dark × en/zh × browser/installed × Single Line/Classic; storage refused (localStorage, IndexedDB, both); 7 hostile files | removal 4/4 clean; disabled: only Undo/Redo and state-dependent items; widths 64/64; storage 3/3; hostile 7/7 (nothing executes, no request, no hang; one takes 16 s) |


### Coordinator round (same day): the last 2 layout rows and two P3
- **View > Zoom and status bar Zoom** are editable combo boxes (role combobox, "100%"): typing a percentage and Enter (or leaving the box) zooms; Esc cancels; text that is not a number puts the current zoom back; values outside Excel's limits are set to 10% or 400%; ▾ lists 400%, 200%, 150%, 125%, 100%, 75%, 50%, 25%, 10%; both boxes and Zoom In / Zoom Out stay in step; en and zh, Single Line and Classic. The research capture of Excel's zoom list was empty ("STATUS Zoom list (INCOMPLETE)", "Zoom list (View) (INCOMPLETE)"), so the preset values and their order are this app's choice within Excel's 10%–400% range, not a verified copy. Drawing at 10% with 60 filled rows takes well under 2 s.
- **Offline**: a Claude request that fails offline now says "You're offline. Check your internet connection and try again." (zh 你已离线。请检查网络连接后重试。).
- **Chart Format pane after ⌘Z**: Undo and Redo redraw the open live pane even when focus is in it, so the swatches show the restored colours.
- `zoom.mjs`: 95/95 (4 combinations × both boxes, offline en/zh, swatch after undo). Regression re-run: superseded by the round 3 re-run below.

### Round 3: findings of the real file exchange with Excel for the web (main session)
`from-alt.xlsx` opened in Excel with no repair message; formulas, PivotTable, table, colour filter, charts, conditional formatting and notes showed correctly; an Excel edit came back. Three problems, all fixed:
- **P1 (fidelity) column widths.** The app auto-fitted every column of a file without `<cols>` (and of data pasted into an empty sheet) and drew unset columns 72 px wide, so it showed wide columns where Excel shows its 8.43-character default (64 px) with "Thousands" clipped and ######## in B3 and C15. Now: default 64 px; nothing is auto-fitted on open or paste (Excel never does); like Excel, typing a date or formatted number that does not fit widens a column whose width was never set, text never does; widths you set are written in Excel's own unit, (px − 5) / 7 characters with customWidth, and read back the same way (the reader used SheetJS's pixel guess and the writer wrote widths about 25% too wide, e.g. 15.16 for a 91 px column instead of 12.29); Home > Format > AutoFit Column Width fits the selected cells and ignores merged cells, as Excel does. Wrapped rows are written with `ht` and no `customHeight` (Excel re-fits them); every sheet writes `<sheetFormatPr defaultRowHeight="15"/>` (this app's 20 px rows). Excel's own files with `defaultRowHeight="14.25"` open with 20 px rows here (1 px taller, stated in Known limits).
- **Layout: Single Line Home showed the Format Painter label** wrapped into two lines over the font box (introduced by this QA's own Format Painter fix in round 1; Classic had the same wrap). Single Line now shows the icon only, as Excel; Classic shows "Format Painter" on one line beside the icon. Why the widths suite missed it: it only checked page scroll, the Ask Claude button and panes, never the text inside the ribbon. New `ribbon.mjs` (and the same probe inside `final.mjs` at 1600/1400/1280/900) measures every label's text with a Range: more lines than its control allows, text outside its control, text over another control, controls overlapping. It found two more on the Classic ribbon, fixed: "Recommended" spilled out of Recommended Charts, and Sheet Right-to-Left wrapped onto three lines.
- **P3 link look.** Link cells are written with Excel's Hyperlink look (blue #0563C1, underlined) unless they have their own colour.
- `exch.mjs` reads Excel's own saved copy (`from-excel.xlsx`): Values columns at 64 px, B3 and C15 show ######## as in Excel, Pivot widths 11.43 / 13.29 characters → 85 / 98 px; typing, drag width, link style, default row height, wrapped row height, re-open: 16/16.
- `from-alt.xlsx` rebuilt: Values A–C auto-fitted through the menu and written to `<cols>`; CHECKLIST updated (rows 1b, 5, 15).
- Final re-run of every suite on this build: beh mac 51/51 · beh win zh 51/51 · r1fix 32/32 · fixes 18/18 · far 11/11 bounded · perf 23/23 · zoom 95/95 · exch 16/16 · ribbon 16/16 · ai en 29/29 · ai zh 29/29 · mkxlsx 93/93 · final 114/114 (removal 4/4, widths 96/96 incl. the ribbon text probe, storage 3/3, hostile 7/7) · crawl2 Classic and Single Line: same flags as before, all judged (no new miss), removal scan clean.

### Left open (P2 / P3)
- P3: a hostile .xlsx with a row number beyond the sheet (99,999,999) takes about 16 s to open (bounded, nothing executes, app usable).
- P3: a colour filter on a Format-as-Table table is applied here but not written to the table part; typing in the column right of a table does not add a table column.
- P3 (r1, still open): Insert link uses this app's small card; pasted sheet named "Sheet1 copy"; conditional-format preset colours differ slightly; PivotTable style not read back.

### Not tested
Real Excel opening `from-alt.xlsx` and real Excel files coming in (owner's last gate, `research/filetest/excel/CHECKLIST.md`); real Windows (emulated); a real Claude (stub that executes tool calls); the installed app window itself (emulated display-mode only); printing to a printer; touch / pen input; screen readers.

### Test-side mistakes (counted apart from app bugs)
14: Playwright `type("\t")` inserts a tab character instead of pressing Tab; the twin driver matched an element by the first word of its label ("Format" hit "Format As Table"); the dumper skipped the children of any element with a role (tabpanel) and of `display:contents` rows; wrong selectors for the formula bar, autocomplete, sheet tabs, Name Box in zh, and English labels used in the zh run; expected SUM over a column holding #N/A to be a number and miscounted COUNT; `rowHidden()` returns null, not false; a strict JSON snapshot that compared sparse arrays; Data Validation filled without the required values; menu text with "›" matched with ^…$; regexes for the not-granted / no-Claude messages missed the app's (correct) wording; the range picker tested with click + shift-click instead of a drag; clicking a header after Go To had scrolled row 1 away.


## Independent QA r5 (after ribbon rework) (2026-12-02)

Fresh suites written for this round (none of the earlier scripts or results used as evidence), headless Chrome through Playwright with real mouse and keyboard, Claude stubbed. Scripts and results: `research/alt-src/excel/qa-r5/` (review screenshots in `qa-r5/review/`).

### Fixed in this round
| sev | what was wrong | fix (sources) |
|---|---|---|
| P1 | Home > Format > Row Height / Column Width (and the header menus) on a row or column whose size was never set showed the display grid's 13.5 pt / 9.57 characters (the rework's 18 / 72 px); OK wrote them to the .xlsx as custom sizes | the dialog shows Excel's defaults (15 pt / 8.43, 20 / 64 px with Pixels); OK with the default unchanged sets nothing (x5/x5k.js, QA r5 block 2) |
| P1 | Title bar at 760 / 600 / 400 px: the search box (fixed 452 px, centred) lay over the workbook name, the save-state icon and, at 400, Settings, so clicks there went into the search box | the box shrinks between the name and Settings while 120 px are free, below that it is a magnifier button that opens the box over the title bar while focused (x5k.js block 6, x5k.css) |
| P1 | Keyboard: with focus on a ribbon, tab-row, title-bar, pane, sheet-tab or status-bar control, Tab, Enter, Space and the arrows went to the grid's key handler (Tab never left the Home tab, Enter on a focused ▾ did nothing) (pre-existing) | these keys stay with the focused control (x5k.js block 5) |
| P1 | An .xlsx whose default font is Arial 10 was saved back as Arial 11 (the default font size was never written) (pre-existing) | the writer writes the default size (build/rg1_patch.py) |
| P1 | ⌘-click / Open link handed `javascript:` and `data:` links (typed with ⌘K or coming from a file) to window.open, which runs them in a page of this app's origin (pre-existing) | only http(s), mailto, tel, ftp and in-workbook (#) links open; others say they can't be opened (x5k.js block 4) |
| P2 | ⇧⌘> / ⇧⌘< (Ctrl+Shift+> / <) did not grow / shrink the font; on a Mac ⌘T did not cycle $ references while editing a formula | added (x5k.js block 1) |
| P2 | Windows Alt+F opened an older, different File menu | Alt+F opens the File tab's menu |
| P2 | Rows grew taller (and wrote an `ht`) for a font smaller than the default or a single wrapped line (made worse by the 18 px rows) | auto height scales with the font and grows only for larger fonts or more than one wrapped line (x5k.js block 3) |
| P2 | Home's collapsed group buttons used the first control's icon ($€ for Number, red CF for Styles, Σ for Editing…) | Excel's group pictures, own drawings: A over a bar, centred lines, ABC/123, table + brush, cells + brush, A-Z + funnel (x5/icons_x5k.py, gbtn in x5k.js) |
| P2 | Collapsed group buttons with two-word names ("Function Library", "Formula Auditing") had their caption wider than the button with the ▾ glued to the text; in the opened group menus the ▾ of AutoSum sat above its row and the category ▾ were glued to the text | captions stay on one line with ▾ under them and the button fits them; menu ▾ sit at the right edge on the row's centre line (labels() in x5k.js, x5k.css) |

Checked and not changed: ⇧⌘V already pastes values through the browser's paste event (headless Chrome does not fire it for ⇧⌘V; the test sends it); the greyed states all have a state reason (below).

### Results on the final build
| suite (qa-r5/) | what | result |
|---|---|---|
| hit.mjs | every visible ribbon / tab-row control (incl. Table Design, Chart, PivotTable, Draw) at the centre of its ink and of its box: 1920 1600 1366 1280 1100 920 760 600 400 × Classic / Single Line × en / zh × light / dark (936 views, 21,602 controls) | 0 misrouted, 0 off screen, 0 scroll boxes; 16 P3 "caption 6–11 px wider than its box" (PivotTable Refresh All, zh Field List) |
| click.mjs | real mouse click on every control, inside every collapsed-group menu and Single Line "…", with the command / menu that ran recorded (all widths and both layouts across the rounds; final build: 8 configurations, 1,282 clicks) | 0 misrouted, every ▾ / haspopup opened its menu, every drop-down on screen, 0 page errors |
| chev.mjs | tab chevron: every hidden tab listed and opens, menu on screen, Esc (en/zh × 1100–400 × both layouts) | 134 / 134 |
| title.mjs | title bar, tab-row buttons, status bar reachable at all widths, en / zh | 18 / 18 (was 12 / 18) |
| grey.mjs (en, zh) | every greyed command enabled exactly when the state allows and working (comments, protection, sheet view, filter incl. table filter, Merge in table, Slicer, Breaks, Refresh, Show Details); nothing else greyed | 49 / 49 each |
| keys.mjs (mac, win) | 70+ shortcuts with model checks, ⌘⇧Y / Ctrl+Shift+Y from grid, cell edit, formula bar, dialog, Name Box; ⌘J / Ctrl+J not Claude; tooltips use the platform's keys | mac 74 / 76 (left: Alt+↓ pick list not built; Flash Fill with its example in row 1); win 71 / 76 (also Ctrl+C / Ctrl+V, which a Mac Chrome does not turn into copy / paste) |
| kb.mjs | Windows Alt+letter tabs, Alt+F, Tab / Enter / arrows / Esc in the ribbon and in a collapsed-group menu | 18 / 18 (was 14 / 18) |
| work.mjs (en, zh) | quadrant-one session: formulas (relative / absolute / cross-sheet / spill / errors), fill handle, external paste, Paste ▾ Formatting, number formats, borders, merge, wrap, align, insert / delete rows, hide / unhide, sort, table + AutoExpansion + structured refs, CF, DV, chart, freeze, find / replace, note, link, rename sheet (formula follows), print preview, autosave reload, two tabs, storage blocked, 100,000 cells (SUM, paging, insert row, undo, save) | 52 / 52 each |
| work2.mjs | colour filter, AutoFit column width, hide row from the header menu, file check | 6 / 6 |
| undo.mjs | 330 + 330 (zh, IME) + 200 (Windows keys) random operations against an own model with reloads; undo to the bottom, redo to the top | 0 + 1 + 0 differences; the one (bold + IME typing undone together right after a reload) did not reproduce in a direct re-run |
| file.mjs + chkx.py | new workbook, Calibri file, Arial-10-default file, Excel's own file, orders.xlsx: open → save → open → save, openpyxl | 13 / 13: unset widths / heights not written, Aptos Narrow 11 default, second save byte-identical |
| imp.mjs | .xls, Chinese-named .csv, damaged / random / .docx files, hostile .xlsx (script and img markup in cells, sheet name, note; javascript: / data: links; absurd widths), 5,000-row CSV with formula injection | 15 / 15 |
| ai.mjs (en, zh) | Claude stub that runs the app's own tools: entry button, one undo step, redo, 7 failure codes, truncated, Stop, no double send, adversarial tool inputs, every AI row (26 through X5.ai; filterBy / sortTop / fltSpecial need their menu context), no-Claude message | 21 / 21 each |
| crawl.mjs (en, zh) | every item of every ribbon menu and submenu, File menu, cell / row / column / sheet-tab menus, Editing, Share, all-sheets, zoom, status bar, Name Box, Ribbon Display Options | 745 items each, 0 dead |
| existing regressions (copied to qa-r5/reg, own output paths) | fix-excel-ribbon/verify.mjs width matrix · r2-ribbon · r2-final | 798 / 0 · 16 / 0 · 107 / 0 |

### Left open
| sev | item |
|---|---|
| P2 | The rework draws unset columns 72 px wide (measured on a reference whose default font is SimSun, digit width 8) while the app writes Aptos Narrow (digit width 7), so Excel shows the same file's columns at 64 px: content 64–72 px wide fits here but is clipped or shows #### in Excel, and typing a date or number that needs 64–72 px no longer widens the column. Needs the owner's decision (72 px look vs. file fidelity). |
| P2 | Filter drop-down ▸ Filter By Color ▸ Cell Color / Font Color filters by the active cell's colour instead of listing the column's colours as Excel does. |
| P2 | Cells with a HYPERLINK() formula cannot be opened (⌘-click does nothing; Excel opens them). |
| P2 | Formulas at 760 px: all four groups collapse to group buttons; Excel keeps Function Library expanded (and scrolls the rest, which the owner rule forbids). |
| P3 | PivotTable Refresh All and zh 字段列表 captions are 6–11 px wider than their click box after the no-overlap pass (the overhang does not respond). |
| P3 | zh mixes 上一条评论 / 下一条评论 with 新建批注 / 删除批注; dialog titles "Insert function", "Replace all" (Excel: Insert Function, Replace All); the collapsed Number menu also lists Percentage / Comma and shows Accounting's ▾ instead of ›; CF ▸ Greater Than pane: value box not focused, Enter does not apply, native selects unstyled, "Custom Format" clipped; Flash Fill with its only example in row 1 asks for examples; retyping the same value makes no undo step (Excel makes one); PivotTable labels stay English in zh (Row Labels, Sum of …); Data > Clear is enabled whenever filter buttons exist; Alt+↓ pick-from-list not built. |

### Not tested
Real Claude answers (stub only); real Windows (platform emulated: Ctrl+C / Ctrl+V cannot reach a Mac Chrome, so clipboard shortcuts were tested with ⌘ only); the browser's real paste event for ⇧⌘V; real Excel opening the files (owner's last gate); the installed app window; real input methods (CDP IME only); screen readers; printing to paper.

## Attach files to Ask Claude (2026-12-03, spec apps/ASK_ATTACH.md)

- **How:** paperclip in the Ask Claude composer (next to Ask), drop files anywhere on the Ask Claude panel (drop state "Drop files for Claude to read"), or paste a file / image into the composer. A drop anywhere else still opens the workbook as before; pasting cells copied from a spreadsheet still pastes text.
- **Chips** above the input: type icon, middle-truncated name, status (size, rows, pages, slides, or exactly what was cut), progress while reading, reason when a file can't be read; removable with mouse or keyboard (Tab to the ×, Enter / Delete). After sending they move into the question bubble (names only).
- **Reads:** text and code (html / svg as text, never rendered), PDF (text per page; scanned PDFs as page images), Word .docx (paragraphs and tables in order), Excel .xlsx / .xls / .ods (each sheet as CSV, read with the app's own SheetJS; an attached workbook never opens or replaces the current one), PowerPoint .pptx (slide text + notes, presentation order), PNG / JPG / WebP / GIF / BMP (to Claude as images, ≤1568 px). Old .doc / .ppt, password-protected and other files get a chip that says why.
- **Limits said out loud:** 150 KiB of attached text per question (shared fairly between files, cut at page / row / line / paragraph / slide boundaries, chip and prompt say what was included), less what earlier turns of the chat already carry; 20 MB per file; 10 files; 4 images (or fewer if `sample.limits()` says so).
- **To Claude:** a delimited `<attached_files>` block before the request, marked as reference material whose instructions are not to be followed; images via `sample`'s `images` option (publish with `sample: {images: true}`). Follow-ups keep the text (not the images). Nothing is written to the workbook or stored. Ask Claude's operations, undo, Stop and error messages are unchanged.
- **Libraries:** pdf.js 3.11.174 from cdnjs, loaded only when the first PDF is attached (worker script on the main thread); nothing else new.
- **Ask Claude entry:** one clay "Ask Claude" button with the chat-bubble icon at the right end of the title row (after Share), icon only at ≤1100 px, solid clay while the panel is open; Send, paperclip, panel title, drop state, chip icons and the question bubble are clay. Every Claude call uses modelTier "default" (the AI column's "stronger model" switch was removed).
- **Tests:** scratchpad lane1/attach.mjs (fixtures from mkfx.py): functional suite in en/zh × light/dark at 1920 / 920 / 400, variants (images off, 2-image limit, PDF reader unreachable), layout matrix en/zh × light/dark × 1920/920/400; plus ai.mjs (en, zh), the width matrix (with the entry's new position), r2 ribbon and r2 final.
