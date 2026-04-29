import AppLayout from '@/layouts/app-layout';
import { BlogPost, BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import { Calendar, User, ArrowLeft, Edit, Tag as TagIcon, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import adminBlogPostRoutes from '@/routes/blog-posts';

interface Props {
    post: BlogPost;
}

export default function Show({ post }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Blog Posts', href: '/admin/blog-posts' },
        { title: 'View Post', href: '#' },
    ];

    const formattedDate = post.published_at 
        ? new Date(post.published_at).toLocaleDateString('id-ID', { 
            day: 'numeric', 
            month: 'long', 
            year: 'numeric' 
        }) 
        : 'Not Published';

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`View: ${post.title}`} />

            <div className="mx-auto max-w-5xl space-y-8 pb-10">
                {/* Header Actions */}
                <div className="flex items-center justify-between">
                    <Button variant="ghost" asChild className="-ml-4">
                        <Link href="/admin/blog-posts">
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Posts
                        </Link>
                    </Button>
                    <Button asChild>
                        <Link href={adminBlogPostRoutes.edit.url(post.id)}>
                            <Edit className="mr-2 h-4 w-4" /> Edit Post
                        </Link>
                    </Button>
                </div>

                {/* Hero Section */}
                <div className="space-y-6">
                    <div className="flex flex-wrap items-center gap-3">
                        {post.is_published ? (
                            <Badge variant="default" className="bg-green-600">
                                <Eye className="mr-1 h-3 w-3" /> Published
                            </Badge>
                        ) : (
                            <Badge variant="secondary">
                                <EyeOff className="mr-1 h-3 w-3" /> Draft
                            </Badge>
                        )}
                        <span className="text-muted-foreground text-sm flex items-center">
                            <Calendar className="mr-1.5 h-4 w-4" /> {formattedDate}
                        </span>
                        <span className="text-muted-foreground text-sm flex items-center">
                            <User className="mr-1.5 h-4 w-4" /> {post.author?.name || 'Unknown Author'}
                        </span>
                    </div>

                    <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                        {post.title}
                    </h1>

                    {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            {post.tags.map(tag => (
                                <Badge key={tag.id} variant="outline" className="flex items-center px-3">
                                    <TagIcon className="mr-1.5 h-3 w-3 opacity-70" /> {tag.name}
                                </Badge>
                            ))}
                        </div>
                    )}
                </div>

                {/* Cover Image */}
                {post.thumbnail_url && (
                    <div className="relative aspect-video overflow-hidden rounded-2xl border shadow-lg lg:aspect-[21/9]">
                        <img 
                            src={post.thumbnail_url} 
                            alt={post.title} 
                            className="h-full w-full object-cover transition-transform hover:scale-105 duration-700" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                    </div>
                )}

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
                    {/* Main Content */}
                    <div className="lg:col-span-3 space-y-8">
                        {/* Excerpt */}
                        {post.excerpt && (
                            <Card className="border-l-4 border-l-primary bg-primary/5">
                                <CardContent className="pt-6 italic text-lg text-muted-foreground leading-relaxed">
                                    "{post.excerpt}"
                                </CardContent>
                            </Card>
                        )}

                        {/* Full Content */}
                        <div className="prose prose-neutral dark:prose-invert max-w-none prose-lg">
                            {post.content.split('\n').map((paragraph, index) => (
                                paragraph ? <p key={index} className="mb-6 leading-relaxed">{paragraph}</p> : <br key={index} />
                            ))}
                        </div>
                    </div>

                    {/* Sidebar Info */}
                    <div className="space-y-6">
                        <Card>
                            <CardContent className="p-6 space-y-4">
                                <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Stats</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Words:</span>
                                        <span className="font-medium">{post.content.split(/\s+/).length}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Last Edited:</span>
                                        <span className="font-medium text-right">
                                            {new Date(post.updated_at).toLocaleDateString('id-ID')}
                                        </span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}