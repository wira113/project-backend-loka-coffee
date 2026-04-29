import { useBlogDetail } from '@/hooks/use-blog-detail';
import { usePage } from '@inertiajs/react';
import { Calendar, User, ArrowLeft, Tag as TagIcon, Loader } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';

export default function BlogDetailPage() {
    const page = usePage<{ slug?: string }>();
    const slugFromUrl = window.location.pathname.split('/').filter(Boolean).pop() ?? '';
    const slug = page.props.slug ?? slugFromUrl;
    const { post, loading, error } = useBlogDetail(slug);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <Loader className="h-8 w-8 animate-spin text-primary" />
                    <p className="text-muted-foreground">Loading blog post...</p>
                </div>
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="text-center">
                    <h1 className="mb-4 text-2xl font-bold">Blog Post Not Found</h1>
                    <p className="mb-6 text-muted-foreground">
                        {error || 'The blog post you are looking for does not exist.'}
                    </p>
                    <Button asChild>
                        <Link href="/blog">Back to Blog</Link>
                    </Button>
                </div>
            </div>
        );
    }

    const formattedDate = post.published_at
        ? new Date(post.published_at).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
          })
        : 'Not Published';

    return (
        <article className="min-h-screen bg-background">
            {/* Back Button */}
            <div className="border-b">
                <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6 lg:px-8">
                    <Button variant="ghost" asChild className="-ml-4">
                        <Link href="/blog">
                            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
                        </Link>
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="mb-8 space-y-6">
                    {/* Meta Information */}
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="text-sm text-muted-foreground flex items-center">
                            <Calendar className="mr-1.5 h-4 w-4" /> {formattedDate}
                        </span>
                        {post.author && (
                            <span className="text-sm text-muted-foreground flex items-center">
                                <User className="mr-1.5 h-4 w-4" /> {post.author.name}
                            </span>
                        )}
                    </div>

                    {/* Title */}
                    <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
                        {post.title}
                    </h1>

                    {/* Excerpt */}
                    {post.excerpt && (
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            {post.excerpt}
                        </p>
                    )}

                    {/* Tags */}
                    {post.tags && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                            {post.tags.map((tag) => (
                                <Badge key={tag.id} variant="outline">
                                    <TagIcon className="mr-1 h-3 w-3" /> {tag.name}
                                </Badge>
                            ))}
                        </div>
                    )}
                </div>

                {/* Cover Image */}
                {post.thumbnail_url && (
                    <div className="mb-8 overflow-hidden rounded-lg border shadow-lg">
                        <img
                            src={post.thumbnail_url}
                            alt={post.title}
                            className="h-auto w-full object-cover"
                        />
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-sm max-w-none dark:prose-invert md:prose-base">
                    <div
                        dangerouslySetInnerHTML={{ __html: post.content }}
                        className="space-y-4 leading-relaxed"
                    />
                </div>

                {/* Footer Section */}
                <div className="mt-12 border-t pt-8">
                    <div className="flex items-center justify-between">
                        <div>
                            {post.author && (
                                <p className="text-sm text-muted-foreground">
                                    Written by <span className="font-semibold">{post.author.name}</span>
                                </p>
                            )}
                        </div>
                        <Button asChild>
                            <Link href="/blog">View More Posts</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </article>
    );
}
