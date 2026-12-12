import { writeFile } from 'node:fs/promises';

const author = 'ramlakhanmadheshiya';
const items = [];
for (let page = 1; ; page++) {
	const response = await fetch(`https://api.github.com/search/issues?q=author:${author}+is:pr+is:merged&per_page=100&page=${page}`);
	if (!response.ok) throw new Error(response.statusText);
	const data = await response.json();
	if (data.incomplete_results || !data.items.length) throw new Error('Incomplete GitHub results');
	items.push(...data.items);
	if (items.length >= data.total_count) break;
}
const prs = items.flatMap(({html_url: url, number, title, pull_request}) => {
	const repo = new URL(url).pathname.split('/').slice(1,3).join('/');
	const merged = pull_request.merged_at?.slice(0,10);
	if (repo.startsWith(author + '/') || !merged) return [];
	return [{repo, number, title, url, merged}];
}).sort((a,b) => (b.merged ?? '').localeCompare(a.merged ?? ''));
await writeFile(new URL('../src/data/prs.json', import.meta.url), JSON.stringify(prs, null, 2) + '\n');
