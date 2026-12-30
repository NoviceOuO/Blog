// @ts-check
import { defineConfig } from 'astro/config';
import { unified} from '@astrojs/markdown-remark' ;
import remarkGfm from 'remark-math';
import rehypeKatex from 'rehype-katex';
// https://astro.build/config
export default defineConfig({
	markdown: {
        processor: unified({
		remarkPlugins: [remarkGfm],
		rehypePlugins: [rehypeKatex],
        }),
    },
});
