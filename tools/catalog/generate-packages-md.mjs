// Writes src/assets/packages.md, served at https://api.itkamianets.com/packages.md: every package of
// the framework in one Markdown file, for developers and AI agents choosing packages for a new API.
// Generated from the same catalog as the website (src/data/catalog), so the two never disagree.
// Runs before every build; edit the catalog, not the output.
//
// Usage: node tools/catalog/generate-packages-md.mjs

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const readJson = async (file) => JSON.parse(await readFile(path.join(rootDir, file), 'utf8'));

const packages = await readJson('src/data/catalog/packages.json');
const constructors = await readJson('src/data/catalog/constructors.json');
const apis = await readJson('src/data/catalog/apis.json');
const company = await readJson('src/data/company/company.json');

const siteUrl = (company.siteUrl || 'https://api.itkamianets.com').replace(/\/$/, '');
const orgUrl = 'https://github.com/WebArtWork';
const repoUrl = (repo) => (repo.startsWith('https://') ? repo : `${orgUrl}/${repo}`);

const STATUS = { planned: 'planned', 'in-progress': 'in progress', released: 'released' };

const GROUPS = [
	{ name: 'Runtime', text: 'The module loader every API runs on: config, modules and their order.' },
	{
		name: 'Core',
		text: 'The CLI and the server engine: Express, MongoDB, sessions, Socket.IO and CRUD.',
	},
	{ name: 'Modules', text: 'Feature modules an API adds when it needs them, each one a waw module.' },
];

const usedBy = (slug) =>
	packages.filter((item) => item.dependencies.includes(slug)).map((item) => item.slug);
const anchor = (slug) => `#${slug.replace(/[^a-z0-9-]/g, '')}`;
const link = (slug) => `[\`${slug}\`](${anchor(slug)})`;
const list = (items) => items.map((item) => `- ${item}`).join('\n');
const FENCE = '```';

/** The package's main public members as a table; pipes in member names are escaped for Markdown. */
const apiTable = (item) =>
	item.api.length
		? [
				'',
				item.status === 'planned' ? '**API (planned names):**' : '**API:**',
				'',
				'| Member | What it does |',
				'|---|---|',
				...item.api.map(
					(entry) => `| \`${entry.name.replace(/\|/g, '\\|')}\` | ${entry.text} |`,
				),
				'',
			].join('\n')
		: '';

const exampleBlock = (item) =>
	item.example
		? [
				'',
				'**Example:**',
				'',
				`${FENCE}${item.example.trim().startsWith('{') ? 'json' : 'js'}`,
				item.example,
				FENCE,
				'',
			].join('\n')
		: '';

const installBlock = (item) =>
	item.packageId ? [FENCE + 'text', `npm install ${item.packageId}`, FENCE].join('\n') : item.install;

const packageSection = (item) => {
	const users = usedBy(item.slug);
	const includes = item.current.length
		? `**Includes:**\n\n${list(item.current)}`
		: `**Will include:**\n\n${list(item.features)}`;

	return `### ${item.slug}

${item.summary}

| | |
|---|---|
| npm | ${item.packageId ? `\`${item.packageId}\`` : 'not on npm'} |
| Status | ${item.version ? `v${item.version}` : STATUS[item.status]} |
| Depends on | ${item.dependencies.length ? item.dependencies.map(link).join(', ') : 'nothing'} |
| Used by | ${users.length ? users.map(link).join(', ') : 'nothing in the framework'} |
| Repository | ${repoUrl(item.repo)} |
| Page | ${siteUrl}/packages/${item.slug} |

**Purpose.** ${item.purpose}

**Usage.** ${item.usage}

${includes}
${apiTable(item)}${exampleBlock(item)}
**Install:**

${installBlock(item)}
${item.requirements.length ? `\nRequirements:\n\n${list(item.requirements)}\n` : ''}`;
};

const constructorSection = (item) => `### ${item.name}

${item.description}

| | |
|---|---|
| Kind | ${item.tagline} |
| Status | ${STATUS[item.status]} |
| Built with it | ${item.examples.join(', ') || '-'} |
| Starts with | ${item.packages.map(link).join(', ') || '-'} |
| Adds when needed | ${item.optional.map(link).join(', ') || '-'} |
| Your project | ${item.generated.map((name) => `\`${name}\``).join(', ')} |
| Starter repository | ${repoUrl(item.repo)} |
| Page | ${siteUrl}/constructors/${item.slug} |
`;

const apiSection = (item) => `### ${item.name}

${item.description}

| | |
|---|---|
| Status | ${STATUS[item.status]} |
| Constructor | ${constructors.find((c) => c.slug === item.constructorSlug)?.name ?? item.constructorSlug} |
| Framework packages | ${item.packages.map(link).join(', ')} |
| Own modules | ${item.parts.map((part) => `\`${part.name}\``).join(', ')} |
| Clients | ${item.applications.map((app) => `${app.name} (${app.url})`).join(', ') || '-'} |
| Page | ${siteUrl}/apis/${item.slug} |
`;

const markdown = `# IT Kamianets API Framework: packages

Every package of the IT Kamianets API Framework (also called API ITKP): what it does, what it depends on, and how to install it. Use this file to choose packages for a new back-end API.

- Website: ${siteUrl}
- Source: ${orgUrl}
- This file: ${siteUrl}/packages.md (generated from the website catalog on every build)

${packages.length} packages: ${GROUPS.map((group) => `${packages.filter((item) => item.group === group.name).length} ${group.name.toLowerCase()}`).join(', ')}. ${constructors.length} constructors, ${apis.length} API${apis.length === 1 ? '' : 's'}.

## How the framework is built

${FENCE}text
runtime            waw                  loads config and modules
core               waw-core, waw-sem    the CLI and the server engine
modules            waw-<feature>        users, forms, translations, files, Telegram
constructors       waw-default, ...     starter repositories, one per API stack
your API           server/<module>      your own modules, config and data
${FENCE}

Each layer uses only the layers above it in this list. Business logic stays in your API's modules; a module that more than one API could use belongs in the framework instead, as \`waw-<feature>\`.

## Using packages

**Start an API from a constructor.** Clone its starter repository under your API's name and follow its README.

**Add a module to an API.** waw modules are listed in the project's \`config.json\` under \`modules\`, and waw installs them from GitHub. Packages that are on npm install with \`npm install <npm name>\`. Node.js 24 LTS.

**Change a framework module through a pull request** on its repository. Full flow: ${siteUrl}/docs/build-an-api

## Packages at a glance

${GROUPS.map(
	(group) => `### ${group.name}

${group.text}

| Package | What it does | Depends on |
|---|---|---|
${packages
	.filter((item) => item.group === group.name)
	.map(
		(item) =>
			`| ${link(item.slug)} | ${item.summary} | ${item.dependencies.length ? item.dependencies.map((slug) => `\`${slug}\``).join(', ') : '-'} |`,
	)
	.join('\n')}`,
).join('\n\n')}

## Constructors

A constructor is a starter repository for one kind of API, one per stack: waw today, NestJS planned.

${constructors.map(constructorSection).join('\n')}
## APIs

APIs built on the framework. Their own modules live outside this catalog.

${apis.map(apiSection).join('\n')}
${GROUPS.map(
	(group) => `## ${group.name}

${group.text}

${packages
	.filter((item) => item.group === group.name)
	.map(packageSection)
	.join('\n')}`,
).join('\n')}`;

await writeFile(path.join(rootDir, 'src/assets/packages.md'), markdown.replace(/\n{3,}/g, '\n\n'));
console.log(
	`packages.md: ${packages.length} packages, ${constructors.length} constructors, ${apis.length} APIs`,
);
