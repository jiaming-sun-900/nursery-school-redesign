// Single source of truth for site navigation.
// The top navigation bar (header) is rendered from NAV. Run `npm run build` after editing.

export interface NavLink {
    id: string; // used for element ids: nav-<id> in the header
    label: string;
    href: string;
    // Dropdown grouping: a link with groupTitle starts a group under a non-clickable
    // heading; a link with newGroup starts a group without a heading. A menu with more than
    // one group shows its groups side by side as columns; sameColumn puts a new group below the
    // previous one instead of in a new column.
    groupTitle?: string;
    newGroup?: boolean;
    sameColumn?: boolean;
}

// A first-level entry is either a plain link (href, no children) or a dropdown button
// (children, no href). Dropdown buttons only open their menu; they never load a page.
export interface NavSection {
    id: string;
    label: string;
    href?: string;
    children?: NavLink[];
}

export const NAV: NavSection[] = [
    // Contact is reached from the home page (Contact Us), Staff from the History page.
    { id: 'about', label: 'History', href: 'files/about.html' },
    {
        id: 'curriculum',
        label: 'Curriculum',
        children: [
            {
                id: 'curriculum-overview',
                label: 'Curriculum Overview',
                href: 'files/curriculum_overview.html',
            },
            {
                id: 'math-language-science',
                label: 'Math & Language Through Play',
                href: 'files/math_language_science.html',
            },
            {
                id: 'enrichment',
                label: 'Science Class & More',
                href: 'files/enrichment_programs.html',
            },
            {
                id: 'spanish-songs',
                label: 'Spanish Songs & Lyrics',
                href: 'files/spanish_songs.html',
            },
        ],
    },
    {
        id: 'our-approach',
        label: 'Teaching Approach',
        children: [
            {
                id: 'discipline',
                label: 'Discipline & Guidance',
                href: 'files/discipline.html',
            },
            {
                id: 'parent-extra-support',
                label: 'Extra Help for Children Who Need It',
                href: 'files/extra_support.html',
            },
        ],
    },
    {
        id: 'classrooms-hours',
        label: 'Hours & Classrooms',
        children: [
            // Column 1: daily schedule
            {
                id: 'school-hours',
                label: 'School Day: Start & End Times',
                href: 'files/school_hours.html',
                groupTitle: 'Daily Schedule',
            },
            // Columns 2 and 3: classes by session. Ages and sessions as stated on each
            // classroom page.
            {
                id: 'teddy-bears',
                label: 'Teddy Bears (Ages 2½ - 3)',
                href: 'files/teddy_bears.html',
                groupTitle: 'Morning Classes',
            },
            {
                id: 'bear-cubs',
                label: 'Bear Cubs (Ages 3 - 4)',
                href: 'files/bear_cubs.html',
            },
            {
                id: 'big-bears',
                label: 'Big Bears (Ages 4 - 5)',
                href: 'files/big_bears.html',
            },
            {
                id: 'panda-bears',
                label: 'Panda Bears (Ages 2½ - 3)',
                href: 'files/panda_bears.html',
                groupTitle: 'Afternoon Classes',
            },
            {
                id: 'sun-bears',
                label: 'Sun Bears (Ages 4 - 5)',
                href: 'files/sun_bears.html',
            },
            {
                id: 'bear-tracks',
                label: 'Bear Tracks',
                href: 'files/bear_tracks.html',
                groupTitle: 'Extended Day',
                sameColumn: true,
            },
        ],
    },
    { id: 'summer-camp', label: 'Summer Camp', href: 'files/summer_camp.html' },
    {
        id: 'admissions',
        label: 'Admissions',
        children: [
            {
                id: 'admissions-overview',
                label: 'Accepting Your Offer',
                href: 'files/admissions.html',
            },
            { id: 'apply', label: 'How to Apply', href: 'files/apply.html' },
            { id: 'tuition', label: 'Deposit & Tuition', href: 'files/tuition.html' },
        ],
    },
    {
        id: 'current-families',
        label: 'For Parents',
        children: [
            {
                id: 'communication',
                label: 'Parent-Teacher Communication',
                href: 'files/communication.html',
            },
            {
                id: 'assessment',
                label: 'Assessment & Conferences',
                href: 'files/assessment.html',
            },
            {
                id: 'orientation',
                label: 'Orientation & Transition to School',
                href: 'files/orientation.html',
            },
        ],
    },
];

function esc(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function link(item: NavLink, idPrefix: string, className?: string): string {
    const cls = className ? ` class="${className}"` : '';
    return `<a${cls} id="${idPrefix}-${item.id}" href="${item.href}">${esc(item.label)}</a>`;
}

/** Split a dropdown's links into columns of groups. A new group starts at groupTitle or
 *  newGroup; it starts a new column unless it has sameColumn. */
function groupLinks(children: NavLink[]): NavLink[][][] {
    const columns: NavLink[][][] = [];
    children.forEach((c, i) => {
        if (i === 0 || c.groupTitle || c.newGroup) {
            if (i === 0 || !c.sameColumn) {
                columns.push([]);
            }
            columns[columns.length - 1].push([]);
        }
        const groups = columns[columns.length - 1];
        groups[groups.length - 1].push(c);
    });
    return columns;
}

/** Markup for the items inside <nav class="navbar"> in the header. */
export function renderTopNav(): string {
    return NAV.map((section) => {
        if (!section.children || section.children.length === 0) {
            return `<div class="nav-item">${link(section as NavLink, 'nav', 'nav-link')}</div>`;
        }
        // Each column holds one or more groups; a heading is a non-clickable div above its links.
        const columns = groupLinks(section.children);
        const html = columns
            .map((groups) => {
                const first = groups[0][0].groupTitle;
                const cls = first ? 'dropdown-group' : 'dropdown-group no-heading';
                const inner = groups
                    .map((g) => {
                        const title = g[0].groupTitle;
                        const heading = title ? `<div class="dropdown-heading">${esc(title)}</div>` : '';
                        return heading + g.map((c) => link(c, 'nav')).join('');
                    })
                    .join('');
                return `<div class="${cls}">${inner}</div>`;
            })
            .join('');
        const menuClass = columns.length > 1 ? 'dropdown-content dropdown-columns' : 'dropdown-content';
        return (
            // No href: the router ignores the click (empty href), so the button only opens
            // the menu. tabindex makes it focusable, which keeps the menu open via
            // :focus-within after a click. Never use href="#" (the wrapper page would jump).
            `<div class="nav-item dropdown">` +
            `<a class="dropbtn" id="nav-${section.id}" tabindex="0">${esc(section.label)}</a>` +
            `<div class="${menuClass}">${html}</div></div>`
        );
    }).join('\n');
}
