import { Head, useForm } from '@inertiajs/react';
import { LayoutGrid, Save, X, Calendar as CalendarIcon, Tag as TagIcon, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { BlogPost, BlogTag, BreadcrumbItem } from '@/types';
import AppLayout from '@/layouts/app-layout';
import adminBlogPostRoutes from '@/routes/blog-posts';
import InputError from '@/components/input-error';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

interface Props {
    post: BlogPost | null;
    tags: BlogTag[];
}

export default function Form({ post, tags }: Props) {
    const isEditing = !!post;
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Blog Posts', href: '/admin/blog-posts' },
        { title: isEditing ? 'Edit Post' : 'Create Post', href: '#' },
    ];

    const { data, setData, post: submit, put, processing, errors } = useForm({
        title: post?.title || '',
        slug: post?.slug || '',
        excerpt: post?.excerpt || '',
        content: post?.content || '',
        thumbnail_url: null as File | null,
        is_published: post?.is_published ?? false,
        published_at: post?.published_at ? post.published_at.substring(0, 10) : new Date().toISOString().substring(0, 10),
        tags: post?.tags?.map(t => t.id) || [],
        _method: post ? 'PUT' : 'POST',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEditing) {
            submit(adminBlogPostRoutes.update.url(post.id), { forceFormData: true });
        } else {
            submit(adminBlogPostRoutes.store.url());
        }
    };

    const toggleTag = (tagId: number) => {
        const newTags = data.tags.includes(tagId)
            ? data.tags.filter(id => id !== tagId)
            : [...data.tags, tagId];
        setData('tags', newTags);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={isEditing ? 'Edit Blog Post' : 'Create Blog Post'} />

            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">
                        {isEditing ? 'Edit Post' : 'New Library Entry'}
                    </h2>
                    <p className="text-muted-foreground">
                        {isEditing ? 'Make adjustments to your existing post.' : 'Create a new blog article for your audience.'}
                    </p>
                </div>
                <div className="flex items-center space-x-2">
                    <Button variant="outline" onClick={() => window.history.back()}>
                        <X className="mr-2 h-4 w-4" /> Cancel
                    </Button>
                    <Button onClick={handleSubmit} disabled={processing}>
                        <Save className="mr-2 h-4 w-4" /> {isEditing ? 'Update Post' : 'Save Post'}
                    </Button>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Content</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    placeholder="Enter a catchy title..."
                                />
                                <InputError message={errors.title} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug (URL)</Label>
                                <Input
                                    id="slug"
                                    value={data.slug}
                                    onChange={e => setData('slug', e.target.value)}
                                    placeholder="judul-artikel-anda"
                                />
                                <CardDescription className="text-xs">Leave empty to auto-generate from title.</CardDescription>
                                <InputError message={errors.slug} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="excerpt">Excerpt / Summary</Label>
                                <Textarea
                                    id="excerpt"
                                    value={data.excerpt}
                                    onChange={e => setData('excerpt', e.target.value)}
                                    placeholder="Brief summary used in listings..."
                                    rows={3}
                                />
                                <InputError message={errors.excerpt} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="content">Full Content</Label>
                                <Textarea
                                    id="content"
                                    value={data.content}
                                    onChange={e => setData('content', e.target.value)}
                                    placeholder="Write your story here..."
                                    rows={15}
                                    className="font-serif text-lg leading-relaxed"
                                />
                                <InputError message={errors.content} />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <LayoutGrid className="mr-2 h-4 w-4" /> Publication Settings
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div className="space-y-0.5">
                                    <Label htmlFor="is_published">Publish Post</Label>
                                    <CardDescription>Make it visible to everyone.</CardDescription>
                                </div>
                                <Switch
                                    id="is_published"
                                    checked={data.is_published}
                                    onCheckedChange={(checked: boolean) => setData('is_published', checked)}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="published_at">Publication Date</Label>
                                <div className="relative">
                                    <CalendarIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="published_at"
                                        type="date"
                                        className="pl-10"
                                        value={data.published_at}
                                        onChange={e => setData('published_at', e.target.value)}
                                    />
                                </div>
                                <InputError message={errors.published_at} />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <ImageIcon className="mr-2 h-4 w-4" /> Cover Image
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="thumbnail_url">Upload Thumbnail</Label>
                                <Input
                                    id="thumbnail_url"
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (file) setData('thumbnail_url', file);
                                    }}
                                />
                                <InputError message={errors.thumbnail_url} />
                            </div>

                            {/* Preview existing thumbnail saat edit */}
                            {post?.thumbnail_url && !data.thumbnail_url && (
                                <div className="mt-2 overflow-hidden rounded-md border">
                                    <p className="px-3 py-1 text-xs text-muted-foreground">Current thumbnail:</p>
                                    <img
                                        src={post.thumbnail_url}
                                        alt="Current Thumbnail"
                                        className="h-auto w-full object-cover"
                                    />
                                </div>
                            )}

                            {/* Preview file yang baru dipilih */}
                            {data.thumbnail_url && (
                                <div className="mt-2 overflow-hidden rounded-md border">
                                    <p className="px-3 py-1 text-xs text-muted-foreground">New thumbnail preview:</p>
                                    <img
                                        src={URL.createObjectURL(data.thumbnail_url)}
                                        alt="Thumbnail Preview"
                                        className="h-auto w-full object-cover"
                                    />
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <TagIcon className="mr-2 h-4 w-4" /> Tags
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {tags.map(tag => (
                                    <Badge
                                        key={tag.id}
                                        variant={data.tags.includes(tag.id) ? 'default' : 'outline'}
                                        className="cursor-pointer px-3 py-1"
                                        onClick={() => toggleTag(tag.id)}
                                    >
                                        {tag.name}
                                    </Badge>
                                ))}
                                {tags.length === 0 && (
                                    <p className="text-sm text-muted-foreground italic">No tags available.</p>
                                )}
                            </div>
                            <InputError message={errors.tags} />
                        </CardContent>
                    </Card>
                </div>
            </form>
        </AppLayout>
    );
}
