import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
const posts = defineCollection({
    loader:glob({pattern: '**/*.md' ,base: './src/content/posts'}),
    schema: z.object({
		title: z.string(),                                // 必填：文章标题（文字）
		description: z.string(),                          // 必填：文章摘要（文字）
		pubDate: z.coerce.date(),                         // 必填：发布日期（自动把 "2026-12-29" 转成日期对象）
		updatedDate: z.coerce.date().optional(),          // 选填：更新日期
		category: z.enum(['notes', 'life', 'fun']),       // 必填：只能是这 3 个分类之一
		tags: z.array(z.string()).default([]),            // 选填：标签数组，不写默认是空数组 []
		draft: z.boolean().default(false),                // 选填：是否是草稿，默认 false（公开）
		toc: z.boolean().default(true),                   // 选填：是否显示目录，默认 true
		math: z.boolean().default(false),                 // 选填：是否开启数学公式，默认 false
	}),
});

export const collections = {
    posts,
};