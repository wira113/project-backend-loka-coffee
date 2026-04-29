import { useEffect, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { Calendar, Loader, Search, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { BlogPost } from '@/types';

interface BlogListResponse {
    status: string;
    data: {
        data: BlogPost[];
        current_page: number;
        per_page: number;
        total: number;
    };
}

export default function BlogListPage() {
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [search, setSearch] = useState('');

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);
                setError(null);

                const params = new URLSearchParams({
                    per_page: '10',
                });

                if (search) {
                    params.append('search', search);
                }

                const response = await fetch(`/api/blog?${params.toString()}`);

                if (!response.ok) {
                    throw new Error(`Failed to fetch blog posts: ${response.statusText}`);
                }

                const data: BlogListResponse = await response.json();

                if (data.status === 'success') {
                    setPosts(data.data.data);
                } else {
                    setError('Failed to load blog posts');
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An unexpected error occurred');
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(() => {
            fetchPosts();
        }, 300);

        return () => clearTimeout(timer);
    }, [search]);

    const formatDate = (dateString: string | null) => {
        if (!dateString) return 'Not Published';
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        });
    };

    return (
        <div className="min-h-screen bg-background">
            <Head title="Blog" />

            {/* Header Section */}
            <div className="border-b py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold tracking-tight">Blog & Updates</h1>
                        <p className="mt-4 text-lg text-muted-foreground">
                            Tips, berita, dan cerita seputar dunia kopi dari Loka Coffee.
                        </p>
                    </div>
                </div>
            </div>

            {/* Search & Filter Section */}
            <div className="border-b py-8">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                        <Input
                            placeholder="Cari artikel..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                    
                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-2">
                        <Button variant="outline" className="bg-amber-600 text-white hover:bg-amber-700">
                            Semua
                        </Button>
                        <Button variant="outline">Coffee</Button>
                        <Button variant="outline">Events</Button>
                        <Button variant="outline">Brewing</Button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {loading ? (
                        <div className="flex justify-center py-12">
                            <div className="flex flex-col items-center gap-4">
                                <Loader className="h-8 w-8 animate-spin text-primary" />
                                <p className="text-muted-foreground">Loading blog posts...</p>
                            </div>
                        </div>
                    ) : error ? (
                        <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-6 text-center">
                            <p className="text-destructive">{error}</p>
                        </div>
                    ) : posts.length === 0 ? (
                        <div className="py-12 text-center">
                            <p className="text-muted-foreground">Belum ada artikel yang tersedia.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {posts.map((post) => (
                                <Link
                                    key={post.id}
                                    href={`/blog/${post.slug}`}
                                    className="group block h-full"
                                >
                                    <Card className="overflow-hidden hover:shadow-xl transition-shadow h-full flex flex-col">
                                        {/* Image Container */}
                                        {post.thumbnail_url ? (
                                            <div className="relative aspect-square overflow-hidden bg-gray-100">
                                                <img
                                                    src={post.thumbnail_url}
                                                    alt={post.title}
                                                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                />
                                            </div>
                                        ) : (
                                            <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                                <div className="text-gray-400">No Image</div>
                                            </div>
                                        )}

                                        {/* Content Container */}
                                        <div className="flex flex-col flex-1 p-4">
                                            {/* Category & Date */}
                                            <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                                                {post.tags && post.tags.length > 0 && (
                                                    <span className="flex items-center gap-1">
                                                        <span className="text-pink-600 flex items-center">
                                                            ♥ {post.tags[0].name}
                                                        </span>
                                                    </span>
                                                )}
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3" /> {formatDate(post.published_at)}
                                                </span>
                                            </div>

                                            {/* Title */}
                                            <h3 className="line-clamp-2 text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                                                {post.title}
                                            </h3>

                                            {/* Excerpt */}
                                            <p className="line-clamp-2 text-sm text-muted-foreground mb-4 flex-1">
                                                {post.excerpt || post.content.substring(0, 150)}...
                                            </p>

                                            {/* Read More Link */}
                                            <div className="flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all">
                                                Baca Selengkapnya
                                                <ArrowRight className="h-4 w-4" />
                                            </div>

                                            {post.tags && post.tags.length > 0 && (
                                                <div className="mt-3 flex flex-wrap gap-1">
                                                    {post.tags.map((tag) => (
                                                        <Badge key={tag.id} variant="secondary" className="text-xs">
                                                            {tag.name}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
